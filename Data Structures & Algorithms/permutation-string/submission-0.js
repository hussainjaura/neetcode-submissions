class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let countS1 = new Map();
        let countS2 = new Map();
        // the first thing that I need to do here is get the count for both the frequesncies:
        for(let i = 0; i<s1.length; i++){
            countS1.set(s1[i], (countS1.get(s1[i]) || 0) + 1)
        }


        for(let i = 0; i<s2.length; i++){
            countS2.set(s2[i], (countS2.get(s2[i]) || 0) + 1)
            // if the wiundow is too big then lower the count of the frequecies of letter that just came out;
            // if the index goes out of the window then what we wanna do is that:
            // basically :
            if(i >= s1.length){
                let old = s2[i - s1.length];
                countS2.set(old, countS2.get(old) - 1);
            }


            // same letters, same counts that means we found a permutatio:
            if(this.sameCounts(countS1, countS2)){
                return true
            }
        }


        return false

    }

    sameCounts(countS1, countS2){
        for(let [letter, count] of countS1){
            if(countS2.get(letter) !== count){
                return false
            }
        }
        return true
    }
}
