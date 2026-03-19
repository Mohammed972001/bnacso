/* ============================================================
   BANAEXO — Utilities
   ============================================================ */

'use strict';

/**
 * تحويل الأرقام الإنجليزية إلى عربية
 * @param {number} num
 * @returns {string}
 */
function toArabicNumerals(num) {
  return String(num).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}
