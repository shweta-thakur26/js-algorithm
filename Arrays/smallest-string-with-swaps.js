
/**
 * LeetCode 1202 - Smallest String With Swaps
 * Approach: Disjoint Set Union (DSU)
 * Time Complexity: O(N log N + M * α(N))
 * Space Complexity: O(N + M)
 */

var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;

    // Step 1: Initialize DSU
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);

    // Step 2: Find with Path Compression
    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    // Step 3: Union by Rank
    function union(a, b) {
        let rootA = find(a);
        let rootB = find(b);

        if (rootA === rootB) return;

        if (rank[rootA] < rank[rootB]) {
            [rootA, rootB] = [rootB, rootA];
        }

        parent[rootB] = rootA;

        if (rank[rootA] === rank[rootB]) {
            rank[rootA]++;
        }
    }

    // Step 4: Connect all given pairs
    for (const [a, b] of pairs) {
        union(a, b);
    }

    // Step 5: Group characters by component
    const groups = new Map();

    for (let i = 0; i < n; i++) {
        const root = find(i);

        if (!groups.has(root)) {
            groups.set(root, []);
        }

        groups.get(root).push(s[i]);
    }

    // Step 6: Sort characters in each component
    for (const chars of groups.values()) {
        chars.sort();
    }

    // Step 7: Reconstruct lexicographically smallest string
    const result = [];

    for (let i = 0; i < n; i++) {
        const root = find(i);
        result.push(groups.get(root).shift());
    }

    return result.join("");
};

// Test cases
console.log(
    smallestStringWithSwaps("dcab", [[0, 3], [1, 2]])
); // bacd

console.log(
    smallestStringWithSwaps("dcab", [[0, 3], [1, 2], [0, 2]])
); // abcd

console.log(
    smallestStringWithSwaps("cba", [[0, 1], [1, 2]])
); // abc
