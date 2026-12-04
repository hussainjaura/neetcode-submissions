class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        // I need to get rid of spaces in s as well
        let cleaned = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
        // we can reverse the string and then compare it to the first one:
        let s2 = cleaned.split('').reverse().join('');

        if(cleaned === s2){
            return true
        }else {
            return false
        }
    }
}
