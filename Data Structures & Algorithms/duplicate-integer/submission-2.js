class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // let newArr = new Set(nums)
        // newArr = [...newArr]
        // console.log(newArr)
        // if(newArr.length != nums.length){
        //     return true
        // }
        // else{
        //     return false
        // }

        let newArr =  new Set()
        for (const num of nums){
            if(newArr.has(num)){
                return true
            }
            newArr.add(num)
        }
        return false
    }


}
    //  let nums = [1,2,3,3]

