class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
     let longest = 1;
     let current;

     if(nums.length === 0){
        return 0
     }

    //  we need a set as well and then we would iterate over the set basically:
    let set = new Set(nums);

    //  I think if we run a for loop here and then we would see if the next element is bigger than the:
    for(const num of set){
        if(!set.has(num - 1)){
            // then we have a start
            current = 1;
            // now we need a check condition to see if the start continues or not:
            while(set.has(num + current)){
                current++
                longest = Math.max(longest, current) 
            }
        }
    }

    return longest 
}
}
