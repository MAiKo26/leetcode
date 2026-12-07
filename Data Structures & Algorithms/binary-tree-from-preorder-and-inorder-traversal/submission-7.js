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
    buildTree(preorder, inorder) {
        const inIndex = new Map();
        inorder.forEach((val, i) => inIndex.set(val, i));

        let preIdx = 0;

        const build = (lo, hi) => {
            if (lo > hi) return null;

            const rootVal = preorder[preIdx++];
            const root = new TreeNode(rootVal);
            const mid = inIndex.get(rootVal);

            root.left = build(lo, mid - 1);
            root.right = build(mid + 1, hi);

            return root;
        };

        return build(0, inorder.length - 1);
    }
}