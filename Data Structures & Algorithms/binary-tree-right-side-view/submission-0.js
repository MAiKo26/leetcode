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
     * @return {number[]}
     */
    rightSideView(root) {
        if (!root) return [];

        const queue = [root];
        const result = [];

        while (queue.length > 0) {
            const levelSize = queue.length;
            const level = [];

            for (let i = 0; i < levelSize; i++) {
                const curr = queue.shift();

                level.push(curr.val);

                if (curr.left) queue.push(curr.left);
                if (curr.right) queue.push(curr.right);
            }

            result.push(level);
        }

        let rightMostValueAtEachLevel = [];

        for (let i = 0 ; i < result.length ; i++){
            let curr = result[i];
            rightMostValueAtEachLevel.push(curr[curr.length-1]);
        }


        return rightMostValueAtEachLevel

    }
}
