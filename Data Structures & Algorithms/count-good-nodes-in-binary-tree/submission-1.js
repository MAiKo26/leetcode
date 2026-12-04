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
    goodNodes(root) {

        let highestValueInPath = root.val;
        let good = 1;

        function dfs(root,highestValueInPath){
            if (!root) return 
            
            if (root.val >= highestValueInPath){
                good++;
                highestValueInPath = root.val;
                // console.log("increasing to "+good+" in node "+root.val);
            }else{
                // console.log("Not increasing in node : ",root.val)
            }
          

            if (root.left)   dfs(root.left,highestValueInPath)
            if (root.right)   dfs(root.right,highestValueInPath)

        }


        if (root.left) dfs(root.left,highestValueInPath,good)
        if (root.right)   dfs(root.right,highestValueInPath,good)


        return good
            

        

    }
}
