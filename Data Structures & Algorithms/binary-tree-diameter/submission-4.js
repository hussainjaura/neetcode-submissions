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
    diameterOfBinaryTree(root) {
        // alright lets start with the base case first:
        if(root === null){
            return 0
        }

        // remember the best diameter seen so far:
        let best = 0;
        function height(node){

            if(node === null){
                return 0
            }

            // lets get left n right node now and then we will sum their ans to best:
            let left = height(node.left);
            let right = height(node.right);


            // basically now what we wan't to see is that:
            if((left + right) > best){
                best = left + right
            }

            return Math.max(left, right) + 1
        }

        height(root);
        return best   

    }   
}
