export const MIN_BPM = 20;
export const MAX_BPM = 300;
export const clampBpm = (value) => Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(value)));
