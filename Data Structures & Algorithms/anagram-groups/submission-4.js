class Solution {
    groupAnagrams(strs) {
        // alright so we will use hash maps here and what we are gonna do is that:
        // we will be applying to be able:
        let groups = new Map();

        // alright so lets loop thorugh each word and put the respective value in its respective group:
        for(let word of strs){
            let key = word.split('').sort().join('');

            if(!groups.has(key)){
                groups.set(key, [])
            }

            groups.get(key).push(word)
        }


        return Array.from(groups.values())
    }
}