
/*
 * LeetCode 1201: Ugly Number III
 * Difficulty: Medium
 *
 * Problem:
 * Given four integers n, a, b, and c, return the nth ugly number.
 * An ugly number is a positive integer divisible by a, b, or c.
 *
 * Approach:
 * Binary Search + Inclusion-Exclusion + GCD/LCM
 *
 * Time Complexity: O(log(2 * 10^9))
 * Space Complexity: O(1)
 */

function gcd(x, y) {
    while (y !== 0) {
        let remainder = x % y;
        x = y;
        y = remainder;
    }

    return x;
}

function lcm(x, y) {
    return (x / gcd(x, y)) * y;
}

function nthUglyNumber(n, a, b, c) {
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    let low = 1;
    let high = 2_000_000_000;

    while (low < high) {
        const mid = low + Math.floor((high - low) / 2);

        // Count numbers <= mid divisible by a, b, or c
        const count =
            Math.floor(mid / a) +
            Math.floor(mid / b) +
            Math.floor(mid / c) -
            Math.floor(mid / ab) -
            Math.floor(mid / ac) -
            Math.floor(mid / bc) +
            Math.floor(mid / abc);

        if (count >= n) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return low;
}

// Test cases
console.log(nthUglyNumber(3, 2, 3, 5));   // 4
console.log(nthUglyNumber(4, 2, 3, 4));   // 6
console.log(nthUglyNumber(5, 2, 11, 13)); // 10
