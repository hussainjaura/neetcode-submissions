class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        // so if a character repeats in a window then we stop that window right there and update the max substring:
        let left = 0;
        let set = new Set();
        let maxSub = 0;
        for(let i = 0; i<s.length; i++){
            let windowLength = 0;
            while(set.has(s[i])){
                set.delete(s[left]);
                left++
            }
            set.add(s[i]);
            windowLength = set.size;
            maxSub = Math.max(windowLength, maxSub)
        }

        return maxSub
    }
}
