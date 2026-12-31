class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        let out = [];

        nums = nums.sort((a,b)=> a-b);

        function dfs(start,arr){
            console.log("Starting at "+start+" and the arr is "+arr);
            out.push([...arr]);
            if (arr.length == nums.length){
                return
            }

            for (let j = start ; j < nums.length ; j++){
                if (nums[j] === nums[j-1] && j!=start)continue

                arr.push(nums[j]);
                dfs(j+1,arr);
                arr.pop();
            }

        }



        dfs(0,[]);

        return out
    }
}
