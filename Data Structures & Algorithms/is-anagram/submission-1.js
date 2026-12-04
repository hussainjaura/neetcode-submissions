class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // I can use the counting technique for this one:
        let count1 = new Map();
        let count2 = new Map();

        // so basically I am suppose to count the frequencies of both the strings
        // and then if teh frequency is the same then we will 
        // we run 2 different for loops and then what we do is that:
        for(let ch of s){
            count1.set(ch, (count1.get(ch) || 0) + 1)
        }

        // now do the same thing for t as well:
        for(let ch of t){
            count2.set(ch, (count2.get(ch) || 0) + 1)
        }

        if (count1.size !== count2.size) {
            return false;
        }

        for (let [key, count] of count1) {
            if (count2.get(key) !== count) {
                return false;
            }
        }

        return true;
    }
}
