
/**
 * LeetCode 1844: Replace All Digits with Characters
 *
 * Approach: Single Pass
 * Time Complexity: O(n)
 * Space Complexity: O(n) for the character array
 */

/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const chars = s.split('');

    for (let i = 1; i < chars.length; i += 2) {
        const shift = Number(chars[i]);

        chars[i] = String.fromCharCode(
            chars[i - 1].charCodeAt(0) + shift
        );
    }

    return chars.join('');
};

// Test cases
console.log(replaceDigits("a1c1e1"));    // abcdef
console.log(replaceDigits("a1b2c3d4e")); // abbdcfdhe
