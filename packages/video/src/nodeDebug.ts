/** Node's debug output (`NODE_DEBUG=child_process`, `*`, …) prints every child's whole environment, keys included. */
export const assertNoNodeDebug = (nodeDebug: string | undefined): void => {
  if (nodeDebug !== undefined && nodeDebug.trim() !== "")
    throw new Error("Unset NODE_DEBUG: Node's debug output would print the API keys passed to child processes");
};
