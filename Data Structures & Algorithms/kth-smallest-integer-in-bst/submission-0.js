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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {

        let queue = [root];
        let result = [];

        while (queue.length > 0){
            let current = queue.shift();

            result.push(current.val);

            if (current.left) queue.push(current.left)
            if (current.right) queue.push(current.right)
        }

        return result.sort((a,b)=>a-b)[k-1]

    }
}
