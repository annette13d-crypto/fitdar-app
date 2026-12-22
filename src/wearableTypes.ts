export type SourceId = 'apple' | 'garmin' | 'strava' | 'whoop';
export type DirectId = 'strava' | 'whoop';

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
