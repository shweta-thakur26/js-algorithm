
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    const n = nums.length;

    if (n <= 2) return n;

    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    // Longest non-decreasing subarray ending at i
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    // Longest non-decreasing subarray starting at i
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = Math.max(...left);

    // Try replacing each element at most once
    for (let i = 0; i < n; i++) {
        const l = i > 0 ? left[i - 1] : 0;
        const r = i < n - 1 ? right[i + 1] : 0;

        // Connect both sides if possible
        if (
            i > 0 &&
            i < n - 1 &&
            nums[i - 1] <= nums[i + 1]
        ) {
            ans = Math.max(ans, l + 1 + r);
        }

        // Extend only the left side
        if (i > 0) {
            ans = Math.max(ans, l + 1);
        }

        // Extend only the right side
        if (i < n - 1) {
            ans = Math.max(ans, 1 + r);
        }
    }

    return ans;
};
