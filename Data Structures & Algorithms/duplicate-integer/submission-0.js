class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const updatedArr = [...new Set(nums)]
        console.log(updatedArr)
        console.log(nums)

        if(nums.length !== updatedArr.length){
            console.log('there is values appers more than once and as the lenght is equal so it removed')
            return true
        }
        else if(nums.length === updatedArr.length){
            console.log('there is no repeated values')
            return false
        }
    }
}
