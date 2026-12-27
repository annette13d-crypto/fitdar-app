export type SourceId = 'apple' | 'garmin' | 'strava' | 'whoop';
/** Connected through the brand's own sign-in. Apple Watch has none: Apple only shares its data through Apple Health. */
export type DirectId = 'garmin' | 'strava' | 'whoop';

export type Workout = {
  source: SourceId | 'other';
  sourceName: string;
  /** Key the screens translate to a Hebrew name, for example "running". */
  type: string;
  start: number;
  minutes: number;
  km?: number;
  heartRate?: number;
};

export type Recovery = { sleepMinutes?: number; restingHeartRate?: number; recoveryScore?: number };
