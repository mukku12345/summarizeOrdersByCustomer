const { summarizeOrdersByCustomer } = require('./summarizeOrdersByCustomer');

console.log('--- Test 1: basic grouping ---');
console.log(summarizeOrdersByCustomer([
  { id: 101, customer: 'A', amount: 250, status: 'delivered' },
  { id: 102, customer: 'B', amount: 400, status: 'pending' },
  { id: 103, customer: 'A', amount: 150, status: 'delivered' },
]));

console.log('\n--- Test 2: empty array ---');
console.log(summarizeOrdersByCustomer([]));

console.log('\n--- Test 3: cancelled orders excluded ---');
console.log(summarizeOrdersByCustomer([
  { id: 201, customer: 'C', amount: 100, status: 'cancelled' },
  { id: 202, customer: 'C', amount: 300, status: 'delivered' },
]));

console.log('\n--- Test 4: negative amount (should throw) ---');
try {
  summarizeOrdersByCustomer([
    { id: 301, customer: 'D', amount: -50, status: 'delivered' },
  ]);
} catch (err) {
  console.log('Threw as expected:', err.message);
}