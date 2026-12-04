class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // basically we are going to get the frequecny of hte elemnets using counts;
        let count = new Map();

        // so we loop through tthe array and then we get the frequency ad then then the noes
        // bigger htsan K would be the answer:
        for(let num of nums){
            count.set(num, (count.get(num) || 0) + 1)
        }

        return Array.from(count.entries()).sort((a,b) => b[1] - a[1]).slice(0, k).map(pair => pair[0])
    }
}
