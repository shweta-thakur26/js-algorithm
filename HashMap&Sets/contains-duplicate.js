/**
 * LeetCode 217. Contains Duplicate
 * Approach: Hash Set
 * Time: O(n)
 * Space: O(n)
 *
 * @param {number[]} nums
 * @return {boolean}
 */
function containsDuplicate(nums) {
  const seen = new Set();

  for (const number of nums) {
    if (seen.has(number)) {
      return true;
    }
    seen.add(number);
  }

  return false;
}

// Example usage
console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4, 3, 6])); // true
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // true