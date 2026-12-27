class Solution {
    minWindow(s, t) {
        let need = new Map(); // letters t needs
        let have = new Map(); // letters in the window now

        for (let i = 0; i < t.length; i++) {
            need.set(t[i], (need.get(t[i]) || 0) + 1);
        }

        let left = 0;
        let best = Infinity; // shortest length so far
        let result = "";     // CHANGED: the text of that window

        for (let i = 0; i < s.length; i++) {
            // grow: add the new letter on the right
            have.set(s[i], (have.get(s[i]) || 0) + 1);

            while (this.checkValid(need, have)) {
                // save it if it's the shortest so far
                if (i - left + 1 < best) {
                    best = i - left + 1;            // CHANGED
                    result = s.slice(left, i + 1);  // NEW
                }
                // shrink: remove the letter on the left
                have.set(s[left], have.get(s[left]) - 1);
                left++;
            }
        }

        return result; // NEW
    }

    checkValid(need, have) {
        for (let [letter, count] of need) {
            if ((have.get(letter) || 0) < count) {
                return false;
            }
        }
        return true;
    }
}