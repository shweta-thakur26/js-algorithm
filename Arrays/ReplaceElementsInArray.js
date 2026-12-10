
/**
 * LeetCode: Replace Elements in an Array
 * Approach: HashMap (Value -> Index)
 * Time Complexity: O(n + m) average
 * Space Complexity: O(n)
 */

var arrayChange = function(nums, operations) {
    const map = new Map();

    // Store each number with its index
    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    // Apply replacement operations
    for (const [oldValue, newValue] of operations) {
        const index = map.get(oldValue);

        nums[index] = newValue;

        map.delete(oldValue);
        map.set(newValue, index);
    }

    return nums;
};
