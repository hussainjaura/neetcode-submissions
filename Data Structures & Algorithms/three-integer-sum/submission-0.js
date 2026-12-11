class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        // lets use our brain here to solve this problem:
        // now what we wanna do here is that:
        // [-1,0,1,2,-1,-4]
        // baically sort thsi array first that we ca loop over it:
        const sorted = nums.sort((a,b) => a-b);
        let left;
        let right = sorted.length - 1;
        let result = [];

        for(let i = 0; i<sorted.length - 1; i++){
            left = i + 1;
            right = nums.length - 1;

            if(i > 0 && nums[i] === nums[i - 1]) continue;
        
            while(left < right){
                // found the triplet so lets just push this code now:
                if(nums[left] + nums[right] + nums[i] === 0){
                    result.push([nums[left], nums[right], nums[i]])
                    left++
                    right--
                    while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                    }
                }else if(nums[left] + nums[right] + nums[i] < 0){
                    left++
                }else {
                    right--
                }
            }
        }

        return result
    }
}
