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
     * @return {boolean}
     */
    isBalanced(root) {
        // so the tree is balanced if the answer is + 1 no more than that:
        // lets start with the base case first and try to get the answer that way:
        if(root === null){
            // false this time as we expext to return a boolean:
            return true
        }

        let balanced = true;
        function height(node){
            if(node === null){
                return 0
            }

            // lets get left n right node now and then we will sum their ans to best:
            let left = height(node.left);
            let right = height(node.right);

            // that one extra line to get the answer:
            if(Math.abs(left - right) > 1){
                balanced = false
            }


            return Math.max(left, right) + 1
        }

        height(root);
        return balanced


    }
}
