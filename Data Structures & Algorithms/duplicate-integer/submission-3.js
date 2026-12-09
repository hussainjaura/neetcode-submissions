class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // sets can be used:
        // so basically if the set has the number then its an duplicate:
        // what we can do is that we can add each number in the array into a set and then if it has been seen before than we will just return true otherwise return false:
        let seen = new Set();

        for(let i = 0; i<=nums.length - 1; i++){
            if(seen.has(nums[i])){
                return true
            }

            seen.add(nums[i])
        }

        return false
    }
}
