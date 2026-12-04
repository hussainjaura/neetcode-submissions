class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // sets can be used:
        // so basically if the set has the number then its an duplicate:
        let set = new Set();

        for(let i = 0; i<nums.length; i++){
            if(set.has(nums[i])){
                return true
            }else {
                set.add(nums[i])
            }
        }
        return false
        
    }
}
