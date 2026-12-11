class Solution {
  productExceptSelf(nums) {
    const n = nums.length;
    const left = new Array(n);   // left[i]  = product of everything BEFORE i
    const right = new Array(n);  // right[i] = product of everything AFTER i
    const result = new Array(n);

    // Loop 1: build left, going left to right
    left[0] = 1;                 // nothing before index 0, so 1 (not 0!)
    for (let i = 1; i < n; i++) {
      left[i] = left[i - 1] * nums[i - 1];  // what was before, times the number just before me
    }

    // Loop 2: build right, going right to left
    right[n - 1] = 1;            // nothing after the last index
    for (let i = n - 2; i >= 0; i--) {      // >= 0, so index 0 is included
      right[i] = right[i + 1] * nums[i + 1];
    }

    // Loop 3: everything except me = (everything before) * (everything after)
    for (let i = 0; i < n; i++) {
      result[i] = left[i] * right[i];
    }
    return result;
  }
}