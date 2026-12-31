class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let out = [];

        function dfs(counter,arr){
            if (counter == nums.length-1){
            // console.log("Entered with array : "+arr);
            // console.log("Counter is " + counter);
            // console.log("Nums length is " + nums.length);
                out.push([...arr])
                return
            }

            for (let j = 0 ; j < nums.length;j++){
                if (arr.includes(nums[j])) continue
                arr.push(nums[j]);
                dfs(counter+1,arr);
                arr.pop()
                // console.log("---")
            }


        }

        for (let i = 0 ; i<nums.length;i++){
            dfs(0,[nums[i]])
        }

        return out
    }
}
