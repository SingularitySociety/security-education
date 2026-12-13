/**
 * Rejects when `work` has not settled within `timeoutMs`. For calls that accept no AbortSignal:
 * the caller stops waiting and fails with `context`, though the underlying request is not cancelled.
 */
export const withTimeout = async <T>(work: Promise<T>, timeoutMs: number, context: string): Promise<T> => {
  const timer: { id?: ReturnType<typeof setTimeout> } = {};
  const expired = new Promise<never>((_, reject) => {
    timer.id = setTimeout(() => reject(new Error(`${context}: no answer within ${timeoutMs} ms`)), timeoutMs);
  });
  try {
    return await Promise.race([work, expired]);
  } finally {
    clearTimeout(timer.id);
  }
};
