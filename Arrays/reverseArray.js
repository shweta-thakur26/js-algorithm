/**
 * Reverse an array without modifying the original array.
 *
 * @param {Array} arr - The input array.
 * @returns {Array} A new array containing the elements in reverse order.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function reverseArray(arr) {
    return [...arr].reverse();
}

// Example
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

console.log(reverseArray(numbers));
// Output: [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

console.log(numbers);
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

// Export for testing
module.exports = reverseArray;