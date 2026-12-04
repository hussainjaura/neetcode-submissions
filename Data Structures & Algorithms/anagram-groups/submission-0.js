class Solution {
    groupAnagrams(strs) {
        let groups = new Map();

        for (let word of strs) {
            let key = word.split('').sort().join('');

            if (!groups.has(key)) {
                groups.set(key, []);
            }

            groups.get(key).push(word);
        }

        return Array.from(groups.values());
    }
}