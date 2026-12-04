class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // so when you are on the indeex then except yourself just mulitply everything else alright?
        // lets try to solve this using brite first first so for that what we are going to do is that:
        let result = [];
        // so now basically we are going to work with left n right arrays and then that would give us an answer:
        // so for that what we will do is that:
        let left = [];
        let right = [];
        let leftproduct = 1;
        let rightproduct = 1;


        for(let i = 0; i<=nums.length - 1; i++){
            left[i] = leftproduct 
            leftproduct *= nums[i]
        }

        // for the right side now:
        for(let i = nums.length - 1; i>=0; i--){
            right[i] = rightproduct 
            rightproduct *= nums[i]
        }


        // now lets loop one last time to get the answer:
        for(let i = 0; i<nums.length; i++){
            result[i] = left[i] * right[i]
        }


        return result;
    }
}
