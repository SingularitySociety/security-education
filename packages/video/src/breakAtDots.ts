const ZERO_WIDTH_SPACE = "\u200B";
const MIN_BREAKABLE_ADDRESS_CHARS = 12;
const DOTTED_ADDRESS = /[A-Za-z0-9]+(?:\.[A-Za-z][A-Za-z0-9]*)+/g;

/** Lets a long address such as ReportFraud.ftc.gov wrap after a dot instead of spilling out of a narrow card; short ones stay whole. */
export const breakAtDots = (text: string): string =>
  text.replace(DOTTED_ADDRESS, (address) =>
    address.length < MIN_BREAKABLE_ADDRESS_CHARS ? address : address.replaceAll(".", `.${ZERO_WIDTH_SPACE}`),
  );
