class Solution {
  isSubtree(root, subRoot) {
    // Step 2: nothing left to search
    if (root === null) return false;

    // Step 3: does the tree starting HERE match?
    if (this.isSameTree(root, subRoot)) return true;

    // Step 4 + 5: otherwise look left OR right
    return this.isSubtree(root.left, subRoot) ||
           this.isSubtree(root.right, subRoot);
  }

    isSameTree(p, q) {
    if (p === null && q === null) return true;
    if (p === null || q === null) return false;
    if (p.val !== q.val) return false;

    let left = this.isSameTree(p.left, q.left);
    let right = this.isSameTree(p.right, q.right);

    return left && right;
  }
}