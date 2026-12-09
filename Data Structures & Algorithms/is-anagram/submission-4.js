class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // I can use the counting technique for this one:
        // so what we are going to do here is that we will use:
        // bauvcallly if we count each letter up and then we just :

        if (s.length !== t.length) return false;
        let countS = new Map();
        let countT = new Map();


        // now what we will do is that basically we are going to:
        for(let i = 0; i<=s.length - 1; i++){
            countS.set(s[i], (countS.get(s[i]) || 0) + 1)
        }


        for(let i = 0; i<=t.length - 1; i++){
            countT.set(t[i], (countT.get(t[i]) || 0) + 1)
        }
        
        if (countS.size !== countT.size) return false;

        // now we have the values for both and what we are going to do is that:
        // now we are going to have a final for loop and what its gonna do isa that:
        for(let [key, value] of countS){
            // now we will comapre the keys of countS to the value of countT@
            // and if they are different then return false otherwise at the end just return true:
            if(countT.get(key) !== value){
                return false
            }
        }

        return true
    }
}
