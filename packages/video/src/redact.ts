const REDACTED = "***";

/** First line of a child's error output, with every secret value replaced, safe to put in an error message. */
export const safeErrorLine = (text: string, secrets: readonly string[]): string => {
  const firstLine = text.split("\n").find((line) => line.trim() !== "") ?? "";
  return secrets
    .filter((secret) => secret !== "")
    .reduce((line, secret) => line.split(secret).join(REDACTED), firstLine.trim());
};
