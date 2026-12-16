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
     * @return {TreeNode}
     */
    invertTree(root) {
        // base case isf the root is empty then we are just suppose to:
        if(root === null){
            return null
        }


        // now this is where we will swap the values around basically!
        // so for tht what we will do is thaat:
        let temp = root.right;
        root.right = root.left
        root.left = temp

        // now we need to do the recursive calls so basically the values can be 
        this.invertTree(root.left);
        this.invertTree(root.right);


        return root

    }
}
