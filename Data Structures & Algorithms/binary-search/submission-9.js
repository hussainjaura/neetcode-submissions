class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // so basically the problem is binary search and we will o=implement hte mid:
        // thing so left right n mid:
        // basicallt while target is smaller than mid till then we will:
        // just imcreasre the left value:
        let low  = 0;
        let high = nums.length - 1;

        while(low <= high){
            let mid = low + Math.floor((high - low) / 2)

            if(target === nums[mid]){
                // mid + 1 because the index is 0 based:
                return mid
            }

            // if target is smaller than mid:
            if(target < nums[mid]){
                high = mid - 1
            } else {
                low = mid + 1
            }
        }
        return -1
    }
}
