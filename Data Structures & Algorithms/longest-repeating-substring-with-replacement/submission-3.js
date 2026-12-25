class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let count = new Map();
        let best = 0;
        let left = 0;
        
        for(let i = 0; i<s.length; i++){
            // counting using hash map:
            count.set(s[i], (count.get(s[i]) || 0) + 1);

            let biggestCount = Math.max(...count.values());
            // while():
            while((i - left + 1) - biggestCount > k){
                count.set(s[left], count.get(s[left]) -1)
                left++
            }

            best = Math.max((i - left + 1), best)
        }
        return best
    }
}
