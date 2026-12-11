class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let j=0
        for (let i=0; i<nums.length;i++){
            if(nums[i]+nums[j]==target && i != j){
                return [i,j]
            }
            else if(i===nums.length-1){
                j++
                i=-1
            }
        }
    }
}
