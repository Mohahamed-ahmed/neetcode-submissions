class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const test = s.replace(/[^a-zA-Z0-9]/g, "").toLocaleLowerCase()
        console.log(test)

        let left = 0;
        let right = test.length-1;

        while(left < right){

            if(test[left] !== test[right]){
                return false
            }

            left++;
            right--
        }
        return true
    }
}
