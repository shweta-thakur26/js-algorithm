
/**
 * Problem: Count Fertile Pyramids in a Land
 * Approach: Dynamic Programming
 * Time Complexity: O(m * n)
 * Space Complexity: O(n)
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function (grid) {
    const m = grid.length;
    const n = grid[0].length;

    let ans = 0;
    let dp = new Array(n).fill(0);

    // Count normal pyramids (top to bottom)
    for (let i = m - 1; i >= 0; i--) {
        const curr = new Array(n).fill(0);

        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 0) continue;

            curr[j] = 1;

            if (i === m - 1 || j === 0 || j === n - 1) {
                continue;
            }

            curr[j] += Math.min(
                dp[j - 1],
                dp[j],
                dp[j + 1]
            );

            ans += curr[j] - 1;
        }

        dp = curr;
    }

    // Count inverse pyramids (bottom to top)
    dp.fill(0);

    for (let i = 0; i < m; i++) {
        const curr = new Array(n).fill(0);

        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 0) continue;

            curr[j] = 1;

            if (i === 0 || j === 0 || j === n - 1) {
                continue;
            }

            curr[j] += Math.min(
                dp[j - 1],
                dp[j],
                dp[j + 1]
            );

            ans += curr[j] - 1;
        }

        dp = curr;
    }

    return ans;
};

// Example test cases
console.log(countPyramids([
    [0, 1, 1, 0],
    [1, 1, 1, 1]
])); // Output: 2

console.log(countPyramids([
    [1, 1, 1],
    [1, 1, 1]
])); // Output: 2

console.log(countPyramids([
    [1, 1, 1, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 0, 0, 1]
])); // Output: 13
