
/**
 * Problem: Minimum Number of Food Buckets to Feed the Hamsters
 * Difficulty: Medium
 *
 * Given a string hamsters:
 * 'H' = Hamster
 * '.' = Empty space
 *
 * A hamster can be fed if there is a food bucket
 * immediately to its left or right.
 *
 * Return the minimum number of buckets required.
 * Return -1 if it is impossible to feed all hamsters.
 *
 * Examples:
 *
 * Input:  "H..H"
 * Output: 2
 *
 * Input:  ".H.H."
 * Output: 1
 *
 * Input:  ".HHH."
 * Output: -1
 *
 * Constraints:
 * 1 <= hamsters.length <= 10^5
 */

// Optimal Approach: Greedy
// Time Complexity: O(n)
// Space Complexity: O(1)

function minimumBuckets(hamsters) {
    const arr = hamsters.split("");
    const n = arr.length;
    let buckets = 0;

    for (let i = 0; i < n; i++) {

        // Skip empty spaces
        if (arr[i] !== "H") continue;

        // Already fed by a bucket on the left
        if (i > 0 && arr[i - 1] === "B") {
            continue;
        }

        // Prefer placing bucket on the right
        if (i + 1 < n && arr[i + 1] === ".") {
            arr[i + 1] = "B";
            buckets++;
        }

        // Otherwise, place bucket on the left
        else if (i > 0 && arr[i - 1] === ".") {
            arr[i - 1] = "B";
            buckets++;
        }

        // No available adjacent empty space
        else {
            return -1;
        }
    }

    return buckets;
}


// Test Cases
const testCases = [
    "H..H",
    ".H.H.",
    ".HHH.",
    "H",
    ".H.",
    "HH",
    "H.H"
];

testCases.forEach((input) => {
    console.log(
        `Input: ${input} | Output: ${minimumBuckets(input)}`
    );
});
