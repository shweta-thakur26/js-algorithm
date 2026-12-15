
/**
 * LeetCode 1992 - Find All Groups of Farmland
 * Approach: Boundary Detection
 * Time Complexity: O(m * n)
 * Auxiliary Space: O(1), excluding output
 */

/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function (land) {
    const m = land.length;
    const n = land[0].length;

    const result = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            if (land[i][j] === 1) {
                let bottom = i;
                let right = j;

                // Find bottom boundary
                while (bottom + 1 < m && land[bottom + 1][j] === 1) {
                    bottom++;
                }

                // Find right boundary
                while (right + 1 < n && land[i][right + 1] === 1) {
                    right++;
                }

                result.push([i, j, bottom, right]);
            }
        }
    }

    return result;
};
