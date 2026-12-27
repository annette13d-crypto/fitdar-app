/* Watches connect in the iPhone app only. In place of src/wearables.ts. */
const off = { apple: 'off', garmin: 'off', strava: 'off', whoop: 'off' };
export const readState = async () => ({
  status: off,
  direct: {},
  hasApple: false,
  workouts: [],
  recovery: {},
  syncedAt: Date.now(),
  failed: [],
});
export const connect = async () => 'soon';
export const disconnect = async () => true;
export const forgetPhoneLinks = async () => {};
