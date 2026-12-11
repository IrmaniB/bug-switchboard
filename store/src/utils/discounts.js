// The discount codes our store accepts.

export const DISCOUNT_CODES = {
  PLUM10: { code: "PLUM10", type: "percent", value: 0.1, label: "10% off" },
  TREATYOSELF: {
    code: "TREATYOSELF",
    type: "fixed",
    value: 5,
    label: "$5 off",
  },
};

// Looks up a code. "plum10" and " PLUM10 " both work. Returns null if it's not real
export function findDiscount(codeText) {
  const cleaned = codeText.trim().toUpperCase();
  return DISCOUNT_CODES[cleaned] ?? null;
}
