class Solution {
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        let result = [];

        for (let i = 0; i < nums.length; i++) {
            // FIX 1: skip a duplicate i, then carry on outside the if
            if (i > 0 && nums[i] === nums[i - 1]) {
                continue;
            }

            let j = i + 1;
            let k = nums.length - 1;

            while (j < k) {
                let sum = nums[i] + nums[j] + nums[k];

                if (sum === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                    j++;
                    k--;
                    // FIX 3: skip duplicate j's
                    while (j < k && nums[j] === nums[j - 1]) {
                        j++;
                    }
                } else if (sum < 0) { // FIX 2: compare with 0
                    j++; // too small, so go bigger
                } else {
                    k--; // too big, so go smaller
                }
            }
        }

        return result;
    }
}