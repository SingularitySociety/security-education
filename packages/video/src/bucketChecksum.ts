const SHA256_PREFIX = "sha256:";
const SHA256_BYTES = 32;
const HEX_SHA256 = /^[0-9a-f]{64}$/;

/** `sha256:<hex>` from the base64 SHA-256 an S3-style store reports, or null when it reports none. */
export const digestFromChecksum = (checksum: string | undefined): string | null => {
  if (checksum === undefined) return null;
  const bytes = Buffer.from(checksum, "base64");
  return bytes.length === SHA256_BYTES && bytes.toString("base64") === checksum
    ? `${SHA256_PREFIX}${bytes.toString("hex")}`
    : null;
};

/** The base64 SHA-256 an S3-style upload checks the body against. */
export const checksumFromDigest = (digest: string): string => {
  const hex = digest.startsWith(SHA256_PREFIX) ? digest.slice(SHA256_PREFIX.length) : "";
  if (!HEX_SHA256.test(hex)) throw new Error(`Not a sha256:<hex> digest: ${digest}`);
  return Buffer.from(hex, "hex").toString("base64");
};
