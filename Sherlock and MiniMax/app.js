function sherlockAndMinimax(arr, p, q) {
    arr.sort((a, b) => a - b);

    let bestValue = p;
    let bestDistance = -1;

    const checkCandidate = (candidate) => {
        let minDist = Infinity;
        for (let i = 0; i < arr.length; i++) {
            minDist = Math.min(minDist, Math.abs(arr[i] - candidate));
        }
        if (minDist > bestDistance || (minDist === bestDistance && candidate < bestValue)) {
            bestDistance = minDist;
            bestValue = candidate;
        }
    };

    checkCandidate(p);
    checkCandidate(q);

    for (let i = 0; i < arr.length - 1; i++) {
        let mid = Math.floor((arr[i] + arr[i + 1]) / 2);
        if (mid >= p && mid <= q) {
            checkCandidate(mid);
        }
    }

    return bestValue;
}