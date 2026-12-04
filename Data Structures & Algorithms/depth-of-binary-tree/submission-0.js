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
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        // so depth ndoe is where we have to find the longgest way to get to the last node so for that:
        // we are going to 
        // lets do the base case first:
        if(root === null){
            return 0;
        }

        let left = this.maxDepth(root.left);
        let right = this.maxDepth(root.right);

        // now we have the valurs of the left n right so we need to get the bigger value as that
        // one would be the longer one:
        let max = Math.max(left, right);
        // now I wanna call the max 
        return max + 1
    }
}
