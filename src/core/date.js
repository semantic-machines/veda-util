/**
 * Minimal local-date helpers shared by Veda applications.
 * Date formatting and product-specific presets stay in the application.
 */

function pad(value) {
  return String(value).padStart(2, '0');
}

/**
 * Normalize a Date/string/number to a Date.
 * Empty and invalid values return null: that is the parser contract.
 * @param {unknown} value
 * @returns {Date|null}
 */
export function toDate(value) {
  if (value == null || value === '') return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  const date = new Date(/** @type {string|number} */ (value));
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Local midnight of the given date.
 * @param {Date} date
 * @returns {Date}
 */
export function startOfLocalDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Local end of day (23:59:59.999).
 * @param {Date} [date]
 * @returns {Date}
 */
export function endOfLocalDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}

/**
 * `YYYY-MM-DD` for an HTML date input.
 * @param {unknown} date
 * @returns {string}
 */
export function toDateInputValue(date) {
  const value = toDate(date);
  if (!value) return '';
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
}

/**
 * Parse an HTML date input value as local midnight.
 * @param {unknown} value
 * @returns {Date|null}
 */
export function parseDateInputValue(value) {
  const str = String(value ?? '').trim();
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}
