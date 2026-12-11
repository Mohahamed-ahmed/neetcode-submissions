class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // const first = [...s]
        // const second = t.split("")


        // const x = first.sort()
        // const y = second.sort()

        // console.log(first)
        // console.log(second +"////////")
        // console.log(x)
        // console.log(y)

        // return x.join("") === y.join("")

        //another solution

            if (s.length !== t.length) return false;


        const charCount = {};

    // Count frequency of each character in the first string
    for (let char of s) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // Compare frequency with the second string
    for (let char of t) {
        if (!charCount[char]) {
            return false; // Character not found or frequency mismatch
        }
        charCount[char]--;
    }

    return true;

    }
}
