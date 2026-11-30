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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        if (!root) return

        console.log(root)

        if (p.val <= q.val){
            console.log(p.val + " " + q.val)
            if (p.val == root.val) return root
            if (root.val > q.val){
                console.log(root.val + "is superior to " + q.val)

                return this.lowestCommonAncestor(root.left,p,q);
            }else if (root.val < p.val){
                console.log(root.val + "is inferior to " + p.val)

                return this.lowestCommonAncestor(root.right,p,q)
            }


            
            return root
        }else {
            return this.lowestCommonAncestor(root,q,p)
        }


    }
}
