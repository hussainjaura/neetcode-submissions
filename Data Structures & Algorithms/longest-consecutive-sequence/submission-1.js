class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
    let set = new Set(nums);   // fast "is it there?" checks
    let longest = 0;

    for (let num of set) {
        // only start counting if num is the START of a run
        if (!set.has(num - 1)) {
            let current = num;
            let length = 1;

            // keep stepping up while the next number exists
            while (set.has(current + 1)) {
                current++;
                length++;
            }

            longest = Math.max(longest, length);
        }
    }

    return longest;
}
}
