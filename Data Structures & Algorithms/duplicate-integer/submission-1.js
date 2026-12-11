class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const updatedarr = [...new Set(nums)]
        console.log(updatedarr)
        console.log(nums)

        if (nums.length !== updatedarr.length){
            return true
        }
        else if(nums.length === updatedarr.length){
            return false
        }

        // another solution 
        // const seen = new Set()

        // for(const num of nums){
        //     if(seen.has(num)){
        //         return true
        //     }
        //     seen.add(num);
        // }
        // return false
    }

}
