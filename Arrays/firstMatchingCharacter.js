
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    const n = s.length;

    for (let i = 0; i < n; i++) {
        if (s[i] === s[n - i - 1]) {
            return i;
        }
    }

    return -1;
};

// Test cases
console.log(firstMatchingIndex("abcacbd")); // 1
console.log(firstMatchingIndex("abc"));     // 1
console.log(firstMatchingIndex("abcdab"));  // -1
