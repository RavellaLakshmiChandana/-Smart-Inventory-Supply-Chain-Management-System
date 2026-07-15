/**
 * Helper functions for the inventory system
 */

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Calculate total inventory value
 * @param {Array} items - Array of inventory items
 * @returns {number} Total value
 */
function calculateInventoryValue(items) {
  return items.reduce((total, item) => total + (item.quantity * item.unitPrice), 0);
}

/**
 * Check if item is low stock
 * @param {number} quantity - Current quantity
 * @param {number} threshold - Minimum threshold
 * @returns {boolean} True if low stock
 */
function isLowStock(quantity, threshold = 10) {
  return quantity <= threshold;
}

module.exports = {
  formatDate,
  calculateInventoryValue,
  isLowStock,
};
