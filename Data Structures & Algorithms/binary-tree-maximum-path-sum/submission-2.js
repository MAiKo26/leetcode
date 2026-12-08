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
    maxPathSum(root) {
        let best = -Infinity;

        const arm = (node) => {
            if (!node) return 0;

            const left = Math.max(0, arm(node.left));
            const right = Math.max(0, arm(node.right));

            best = Math.max(best, node.val + left + right);

            return node.val + Math.max(left, right);
        };

        arm(root);
        return best;
    }



        // root is father and has 2 children left and right left -> root -> right (or vice versa) 
        // root is in the start and we go to the grandchildren root -> left/right -> left/right
        // path is any length in either case so chain left -> root -> chain right or root -> chain left/right


        
}
