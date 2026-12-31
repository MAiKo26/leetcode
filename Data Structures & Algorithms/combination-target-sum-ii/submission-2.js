class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let output = [];

        candidates = candidates.sort((a,b)=>a-b);

        function dfs(i,curr,total){
            if (total == target){
                output.push([...curr]);
                return
            }

            if (i >= candidates.length || total>target){
                return
            }

            curr.push(candidates[i]);
            dfs(i+1,curr,total+candidates[i]);
            let poped = curr.pop();
            while(poped == candidates[i]){
                i++;
            }
            dfs(i,curr,total);
        }
        

        dfs(0,[],0);

        return output

    }
}
