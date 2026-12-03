export const GITHUB_URL = "https://github.com/decolua/9router";
export const GITHUB_README = "https://github.com/decolua/9router#readme";

/** ABA PayWay secure checkout (dynamic amount). */
export const PAYWAY_URL =
  "https://link.payway.com.kh/aba?id=18E2ED0EE307&code=461423&acc=002292898&dynamic=true";

/**
 * PayWay checkout with a pre-filled amount (USD). The PayWay page reads the
 * `amount` query param and embeds it into the generated KHQR, so the payer's
 * banking app shows the plan price to confirm. If the param is ever ignored,
 * the payer can still enter the amount manually — checkout stays functional.
 */
export const paywayLink = (amount: number) => `${PAYWAY_URL}&amount=${amount}`;
