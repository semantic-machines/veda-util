/**
 * Generic value helpers shared by Veda applications.
 * No Model knowledge: callers pass values or objects with an `id`.
 */

/**
 * First value of a Model property, whether it is an array or a single value.
 * @param {unknown} values
 * @returns {unknown}
 */
export function firstValue(values) {
  return Array.isArray(values) ? values[0] : values;
}

/**
 * Deduplicate models/objects by id, preserving the first occurrence.
 * @template {{ id: string }} T
 * @param {T[]} items
 * @returns {T[]}
 */
export function uniqueById(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

/**
 * Veda boolean literal: `true` or the string `'true'`.
 * @param {unknown} value
 * @returns {boolean}
 */
export function toBoolean(value) {
  return value === true || value === 'true';
}
