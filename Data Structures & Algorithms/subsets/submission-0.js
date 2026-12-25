class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        let output = [];

        let subset = [];
        function dfs(i){
            if (i >= nums.length) {
                output.push(subset.slice())
                return
            }

            subset.push(nums[i])
            dfs(i+1)

            subset.pop()
            dfs(i+1)
        }

        dfs(0)

        return output
    }
}
