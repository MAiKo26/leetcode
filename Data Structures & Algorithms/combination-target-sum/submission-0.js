class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        let output = [];

        function dfs(val,result,start){
            const sum = result.reduce((acc, curr) => acc + curr, 0);

            if (val + sum == target){
                return true
            }

            if (val + sum > target) return false


            for (let i = start ; i < nums.length;i++){
                
                result.push(val);
                let out = dfs(nums[i],result,i);

                // console.log(result);
                // console.log("the out is : "+ out);

                if (out){
                    output.push([...result,nums[i]])
                }
                
                result.pop()

            }

            return false

        }

        for (let i = 0 ; i < nums.length ; i++){
            let result = [];
            let out = dfs(nums[i],result,i);

            if (out){
                output.push([...result,nums[i]])
            }
        }

        return output;
    }
}
