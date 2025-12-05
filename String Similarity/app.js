function stringSimilarity(s) {
    const n = s.length;
    const Z = new Array(n).fill(0);

    let l = 0, r = 0;
    for (let i = 1; i < n; i++) {
        if (i <= r) {
            Z[i] = Math.min(r - i + 1, Z[i - l]);
        }
        while (i + Z[i] < n && s[Z[i]] === s[i + Z[i]]) {
            Z[i]++;
        }
        if (i + Z[i] - 1 > r) {
            l = i;
            r = i + Z[i] - 1;
        }
    }
    return Z.reduce((sum, val) => sum + val, 0) + n;
}