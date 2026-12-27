import {
  isHealthDataAvailable,
  queryCategorySamples,
  queryQuantitySamples,
  querySources,
  queryWorkoutSamples,
  requestAuthorization,
  WorkoutActivityType,
} from '@kingstinct/react-native-healthkit';

import type { Recovery, SourceId, Workout } from './wearableTypes';

const HEART_RATE = 'HKQuantityTypeIdentifierHeartRate';
const RESTING = 'HKQuantityTypeIdentifierRestingHeartRate';
const SLEEP = 'HKCategoryTypeIdentifierSleepAnalysis';
const WORKOUT = 'HKWorkoutTypeIdentifier';
const DAY = 24 * 60 * 60 * 1000;

// Asleep values only: 0 is "in bed" and 2 is "awake".
const ASLEEP = [1, 3, 4, 5];

export const healthAvailable = () => isHealthDataAvailable();

/** Shows Apple's own permission sheet the first time. Read only. */
export const askForHealth = () =>
  requestAuthorization({ toRead: [WORKOUT, HEART_RATE, RESTING, SLEEP] });

/** Garmin Connect, WHOOP and Strava may also write to Apple Health. Their data is told apart here, to leave it out. */
export function sourceOf(name: string, bundleId: string): SourceId | 'other' {
  const text = `${name} ${bundleId}`.toLowerCase();
  if (text.includes('garmin')) return 'garmin';
  if (text.includes('whoop')) return 'whoop';
  if (text.includes('strava')) return 'strava';
  if (text.includes('com.apple.')) return 'apple';
  return 'other';
}

/** Which apps have written data that Fitdar is allowed to read. */
export async function healthSources(): Promise<Set<SourceId | 'other'>> {
  const lists = await Promise.all(
    ([WORKOUT, HEART_RATE, SLEEP] as const).map((type) => querySources(type).catch(() => [])),
  );
  return new Set(lists.flat().map((s) => sourceOf(s.name, s.bundleIdentifier)));
}

type Wanted = (source: SourceId | 'other') => boolean;
type HasSource = { sourceRevision: { source: { name: string; bundleIdentifier: string } } };
const fromWanted = ({ sourceRevision: { source } }: HasSource, wanted: Wanted) =>
  wanted(sourceOf(source.name, source.bundleIdentifier));

const toKm = (quantity: number, unit: string) =>
  unit === 'km' ? quantity : unit === 'mi' ? quantity * 1.609344 : unit === 'm' || unit === 'meters' ? quantity / 1000 : undefined;
const toMinutes = (quantity: number, unit: string) =>
  unit === 'min' ? quantity : unit === 'hr' ? quantity * 60 : quantity / 60;

export async function healthWorkouts(wanted: Wanted): Promise<Workout[]> {
  const all = await queryWorkoutSamples({
    limit: 100,
    ascending: false,
    filter: { date: { startDate: new Date(Date.now() - 28 * DAY) } },
  });
  const samples = all.filter((w) => fromWanted(w, wanted));
  return Promise.all(
    samples.map(async (w, i) => {
      const { name, bundleIdentifier } = w.sourceRevision.source;
      // Average heart rate is one query per workout, so only for the ones on screen.
      const heart =
        i < 8 ? await w.getStatistic(HEART_RATE, 'count/min').catch(() => undefined) : undefined;
      return {
        source: sourceOf(name, bundleIdentifier),
        sourceName: name,
        type: WorkoutActivityType[w.workoutActivityType] ?? 'other',
        start: w.startDate.getTime(),
        minutes: Math.round(toMinutes(w.duration.quantity, w.duration.unit)),
        km: w.totalDistance ? toKm(w.totalDistance.quantity, w.totalDistance.unit) : undefined,
        heartRate: heart?.averageQuantity ? Math.round(heart.averageQuantity.quantity) : undefined,
      };
    }),
  );
}

/** Minutes covered by the intervals, counting overlaps (two devices, one night) once. */
export function coveredMinutes(intervals: [number, number][]): number {
  let total = 0;
  let end = -Infinity;
  for (const [from, to] of [...intervals].sort((a, b) => a[0] - b[0])) {
    if (to > end) {
      total += to - Math.max(from, end);
      end = to;
    }
  }
  return Math.round(total / 60000);
}

export async function healthRecovery(wanted: Wanted): Promise<Recovery> {
  // "Last night" starts at 18:00 yesterday.
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  from.setTime(from.getTime() - 6 * 60 * 60 * 1000);
  const [sleep, resting] = await Promise.all([
    queryCategorySamples(SLEEP, { limit: 0, ascending: true, filter: { date: { startDate: from } } }).catch(() => []),
    queryQuantitySamples(RESTING, {
      limit: 20,
      ascending: false,
      unit: 'count/min',
      filter: { date: { startDate: new Date(Date.now() - 3 * DAY) } },
    }).catch(() => []),
  ]);
  const asleep = sleep.filter((s) => fromWanted(s, wanted) && ASLEEP.includes(Number(s.value)));
  const heart = resting.find((s) => fromWanted(s, wanted));
  return {
    sleepMinutes: coveredMinutes(asleep.map((s) => [s.startDate.getTime(), s.endDate.getTime()])) || undefined,
    restingHeartRate: heart ? Math.round(heart.quantity) : undefined,
  };
}
