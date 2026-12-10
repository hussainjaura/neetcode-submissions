class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded = '';
        for(let word of strs){
            // so what we are suppose to do here is that:
            encoded += word.length + '#' + word;
        }
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = [];
        let i = 0;
        while(i < str.length){
            let j = i;
            while(str[j] !== '#'){
                j++
            }
            let length = Number(str.slice(i, j))
            // now we need to get the word:
            result.push(str.slice(j + 1, j + 1 + length))
            i = j + 1 + length;
        }

        return result
    }
}
