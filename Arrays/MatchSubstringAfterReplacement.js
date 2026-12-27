
/**
 * Problem: Match Substring After Replacement
 * Difficulty: Hard
 *
 * Approach: Character Mapping + Sliding Window
 *
 * Time Complexity: O(k + (n - m + 1) * m)
 * Space Complexity: O(1) - Fixed-size mapping array
 *
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */

var matchReplacement = function (s, sub, mappings) {
    // Create a character replacement lookup table
    const canReplace = Array.from(
        { length: 128 },
        () => new Array(128).fill(false)
    );

    // Store all allowed replacements
    for (const [oldChar, newChar] of mappings) {
        canReplace[oldChar.charCodeAt(0)][newChar.charCodeAt(0)] = true;
    }

    const n = s.length;
    const m = sub.length;

    // Check every possible substring of length m
    for (let i = 0; i <= n - m; i++) {
        let match = true;

        for (let j = 0; j < m; j++) {
            const subChar = sub.charCodeAt(j);
            const sChar = s.charCodeAt(i + j);

            // Characters must match or have a valid replacement
            if (subChar !== sChar && !canReplace[subChar][sChar]) {
                match = false;
                break;
            }
        }

        if (match) return true;
    }

    return false;
};

// Example 1
console.log(
    matchReplacement("fool3e7bar", "leet", [
        ["e", "3"],
        ["t", "7"],
        ["t", "8"],
        ["d", "b"],
        ["p", "b"]
    ])
); // true

// Example 2
console.log(
    matchReplacement("fooleetbar", "f00l", [
        ["o", "0"]
    ])
); // false

// Example 3
console.log(
    matchReplacement("Fool33tbaR", "leetd", [
        ["e", "3"],
        ["t", "7"],
        ["t", "8"],
        ["d", "b"],
        ["p", "b"]
    ])
); // true
