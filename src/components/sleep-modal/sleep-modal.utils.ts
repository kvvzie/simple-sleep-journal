export type SleepLogSaveDecision = {
  shouldSaveSleepLog: boolean;
  hours: number;
  mood: number;
  comment: string;
};

export function resolveSleepLogSaveDecision(params: {
  hours: number;
  mood: number;
  comment: string;
  bodyCareEntryEnabled: boolean;
  bodyCareProductId: string | null;
}): SleepLogSaveDecision {
  const hasNormalLogData =
    params.hours > 0 ||
    params.mood > 0 ||
    params.comment.trim().length > 0;

  const hasBodyCareData =
    params.bodyCareEntryEnabled && params.bodyCareProductId !== null;

  return {
    shouldSaveSleepLog: hasNormalLogData || hasBodyCareData,
    hours: params.hours,
    mood: params.mood,
    comment: params.comment,
  };
}
