class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const first = [...s].sort().join("")
        const second = [...t].sort().join("")
        console.log(first)
        console.log(second)
        
        return first === second
    }
}
