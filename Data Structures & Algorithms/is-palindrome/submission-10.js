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
        const copy = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        // so basically then we would have 2 pointers left and right and then we would solve this in this way that the:
        let left = 0;
        let right = copy.length - 1;

        while(left < right){
            if(copy[left] !== copy[right]){
                return false
            }

            left++
            right--
        }


        return true
    }
}
