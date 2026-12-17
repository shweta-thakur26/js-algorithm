var longestArithmetic = function(nums) {
    const n = nums.length;

    const diff = new Array(n - 1);

    for (let i = 0; i < n - 1; i++) {
        diff[i] = nums[i + 1] - nums[i];
    }

    const left = new Array(n - 1).fill(1);
    const right = new Array(n - 1).fill(1);

    for (let i = 1; i < n - 1; i++) {
        if (diff[i] === diff[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    for (let i = n - 3; i >= 0; i--) {
        if (diff[i] === diff[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = 3;

    for (let i = 0; i < n - 1; i++) {
        ans = Math.max(ans, Math.min(n, left[i] + 2));
    }

    for (let i = 1; i < n - 1; i++) {
        const span = nums[i + 1] - nums[i - 1];

        if (span % 2 !== 0) continue;

        const d = span / 2;

        let l = 0;
        let r = 0;

        if (i >= 2 && diff[i - 2] === d) {
            l = left[i - 2];
        }

        if (i + 1 < n - 1 && diff[i + 1] === d) {
            r = right[i + 1];
        }

        ans = Math.max(ans, l + r + 3);
    }

    return Math.min(ans, n);
};