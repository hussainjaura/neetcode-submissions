class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        // I need to get rid of spaces in s as well
        // now we wanna change this approach from this to two pointers:
        // keep this one:
        // so that means I need to compare this to a reversed string wigh no spaces and caseinsentive:
        const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        // we need to see if the left and right characters are the same or not:
        // so for that we are ogoing to do is that:
        // we will run a loop from left and right:
        let left = 0;
        let right = clean.length - 1
        while(left < right){
            if(clean[left] !== clean[right]){
                return false
            }

            left++
            right--
        }


        return true
    }
}
