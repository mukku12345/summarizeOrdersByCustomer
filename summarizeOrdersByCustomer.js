/**
 * summarizeOrdersByCustomer(orders)
 *
 * Groups an array of e-commerce orders by customer, returning the count
 * and total spend of each customer's non-cancelled orders.
 *
 * @param {Array<Object>} orders - array of order objects:
 *   { id: number, customer: string, amount: number, status: string }
 * @returns {Object} - { [customerName]: { count: number, total: number } }
 *
 * Validation approach (see README.md for full rationale):
 *   Any malformed order causes a clearly-thrown, descriptive Error that
 *   identifies which order (id/index) and which field failed validation.
 */
function summarizeOrdersByCustomer(orders) {
  if (!Array.isArray(orders)) {
    throw new TypeError('summarizeOrdersByCustomer: "orders" must be an array');
  }

  const validateOrder = (order, index) => {
    if (typeof order !== 'object' || order === null) {
      throw new Error(`Invalid order at index ${index}: expected an object.`);
    }

    const { id, customer, amount, status } = order;

    if (typeof id !== 'number' || Number.isNaN(id)) {
      throw new Error(`Invalid order at index ${index}: "id" must be a number.`);
    }
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount < 0) {
      throw new Error(
        `Invalid order (id: ${id}) at index ${index}: "amount" must be a number >= 0.`
      );
    }
    if (typeof customer !== 'string' || customer.trim() === '') {
      throw new Error(
        `Invalid order (id: ${id}) at index ${index}: "customer" must be a non-empty string.`
      );
    }
    if (typeof status !== 'string') {
      throw new Error(
        `Invalid order (id: ${id}) at index ${index}: "status" must be a string.`
      );
    }
  };

  const summary = {};

  // Single pass over the array: O(n), no nested loops.
  for (let index = 0; index < orders.length; index++) {
    const order = orders[index];

    validateOrder(order, index); // throws on any malformed order

    if (order.status === 'cancelled') continue; // excluded from count & total

    const { customer, amount } = order;

    if (!summary[customer]) {
      summary[customer] = { count: 0, total: 0 };
    }

    summary[customer].count += 1;
    summary[customer].total += amount;
  }

  // Round totals to 2 decimal places to avoid floating-point artifacts.
  for (const name of Object.keys(summary)) {
    summary[name].total = Math.round(summary[name].total * 100) / 100;
  }

  return summary;
}

module.exports = { summarizeOrdersByCustomer };