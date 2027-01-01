/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        // so lets start with the base cases right:
        if(p === null && q === null){
            // then they are the same so return true:
            return true
        }

        if(p === null && q !== null){
            return false
        }

        if(q === null && p !== null){
            return false
        }

        if(p.val !== q.val){
            return false
        }

        // all base cases are done here now!
        let left = this.isSameTree(p.left, q.left);
        let right = this.isSameTree(p.right, q.right);

        if(left === true && right === true){
            return true
        }

        return false

    }
}
