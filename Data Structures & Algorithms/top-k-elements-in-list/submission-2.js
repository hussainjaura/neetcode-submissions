class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
    // 1. count each number
    let counts = new Map();
    for (let num of nums) {
        counts.set(num, (counts.get(num) || 0) + 1);
    }

    // 2. buckets[freq] = list of numbers that appear freq times
    let buckets = new Array(nums.length + 1);
    for (let [num, freq] of counts) {
        if (!buckets[freq]) buckets[freq] = [];
        buckets[freq].push(num);
    }

    // 3. walk from the highest freq down, collecting until we have k
    let results = [];
    for (let freq = buckets.length - 1; freq > 0; freq--) {
        if (!buckets[freq]) continue; // empty bucket, skip it

        for (let num of buckets[freq]) {
            results.push(num);
            if (results.length === k) return results;
        }
    }

    return results;
}
}
