class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        // use this using 2 pointer the only catch is that space needs to be O(1):
        // meaning that the space will be not used so we just loop:
        let left = 0;
        let right = numbers.length - 1;

        while(left < right){
            // now we need to check if the sum is equqal to the target o not:
            if(numbers[left] + numbers[right] === target){
                return [left + 1, right + 1]
            }

            if(numbers[left] + numbers[right] > target){
                right--
            }else {
                left++
            }
        }
    }
}
