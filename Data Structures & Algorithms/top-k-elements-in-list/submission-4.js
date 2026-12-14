class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // so we are suppose to give back the most frequent elements here so for that what we can do is that basically:
        // so at first lets just store the values and how much they appear in the array first in an array:
        let hash = new Map();
        // so this would count the frequencies:
        for(let i = 0; i<=nums.length-1; i++){
            hash.set(nums[i], (hash.get(nums[i]) || 0) + 1)
        }

        // now we have all data in the hash map:
        // now we need to sort the hash:
        let array = Array.from(hash);

        let sorted = array.sort((a,b) => b[1] - a[1]);

        return sorted.slice(0, k).map((n) => (n[0]))
    }
}
