const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Wraps measurable figures ("~4.5 min", "5-9s", "<0.2s", "10+", "99/100") in
 * <span class="num"> so the numbers in experience bullets pop when skimmed.
 * Input is escaped first, so the result is safe for `set:html`.
 */
const METRIC_PATTERN =
  /(?:[~≈]|&lt;|&gt;)?\d+(?:[.,]\d+)?(?:\s?[-–]\s?\d+(?:[.,]\d+)?)?(?:\s?(?:ms|s|min|Minuten|Minute|Sekunden|ثانية|ثوانٍ|دقائق|دقيقة)(?![\p{L}])|\+|\/100)/gu;

export const highlightMetrics = (text: string) =>
  escapeHtml(text).replace(METRIC_PATTERN, (match) => `<span class="num">${match}</span>`);
