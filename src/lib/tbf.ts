/** Marks content that still needs the user's input. Rendered as a yellow highlight. */
export const TBF = (what: string) => `[TO BE FILLED BY USER: ${what}]`;
export const TBF_PATTERN = /(\[TO BE FILLED BY USER: [^\]]*\])/;
