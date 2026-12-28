class Solution {
    groupAnagrams(strs) {
        // we need to loop thorugh the strs array and get each one and then sort them out:
        // in their own group:
        let map = new Map();
        for(let str of strs){
            let sorted = str.split('').sort().join('');
            // and then we can group these in a hash map and then we can convert that hash map
            // into an array and display teh results:
            if(!map.has(sorted)){
                map.set(sorted, [])
            }
            map.get(sorted).push(str)
        }

        return [...map.values()]
    }
}