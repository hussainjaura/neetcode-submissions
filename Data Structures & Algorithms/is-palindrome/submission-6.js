class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        // I need to get rid of spaces in s as well
        // now we wanna change this approach from this to two pointers:
        // keep this one:
        let cleaned = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
        // reverse it manually basically:
        let left = 0;
        let right = cleaned.length - 1;

        while(left < right){
            if(cleaned[left] !== cleaned[right]){
                return false
            }
            left++
            right--
        }

        return true
    }
}
