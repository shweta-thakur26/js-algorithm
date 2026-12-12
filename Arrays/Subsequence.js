
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
    const n = s.length;
    const m = t.length;

    if (n > m) {
        return false;
    }

    const pref = new Array(n + 1);
    const suff = new Array(n + 1);

    pref[0] = -1;

    let j = 0;

    // Build prefix array
    for (let i = 0; i < n; i++) {
        while (j < m && t[j] !== s[i]) {
            j++;
        }

        if (j === m) {
            pref[i + 1] = m;
        } else {
            pref[i + 1] = j++;
        }
    }

    suff[n] = m;
    j = m - 1;

    // Build suffix array
    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && t[j] !== s[i]) {
            j--;
        }

        if (j < 0) {
            suff[i] = -1;
        } else {
            suff[i] = j--;
        }
    }

    if (pref[n] !== m) {
        return true;
    }

    // Check whether removing one character is sufficient
    for (let i = 0; i < n; i++) {
        if (pref[i] < suff[i + 1] - 1) {
            return true;
        }
    }

    return false;
};

// Example
console.log(canMakeSubsequence("abc", "adbc")); // true
