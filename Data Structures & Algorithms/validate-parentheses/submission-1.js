class Solution {
    isValid(s) {
        // now here in this stack only the opening brackets from s should be pushed in the st:
        let st = [];
        // this is just to compare and a lookup table:
        let brackets = {
            '(': ')',
            '{': '}',
            '[': ']'
        };

        for (let ch of s) {
            if (brackets[ch]) {
                st.push(ch)
            } else {
                // ch is a closer:
                // 1. if st is empty, return false
                if(st.length === 0){
                    return false
                }
                // 2. pop the top of st into a variable
                let top = st.pop()
                // 3. if brackets[thatVariable] !== ch, return false
                if(brackets[top] !== ch){
                    return false
                }
            }
        }

        // valid only if nothing is left over
        return st.length === 0
    }
}