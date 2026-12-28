class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // using sets here to get an answer so I will make new set and then loop thorugh it and then I will
        // see if it is available in the set or not
        let best = 0;
        let set = new Set(nums);
        for(let num of set){
            let length = 0
            if(!set.has(num - 1)){
                // this means that the num is the start:
                length = 1
            
                let current = num
                while(set.has(current + 1)){
                length += 1;
                current += 1;
                }
                best = Math.max(best, length)
            }
        }
        return best 
    }
}
