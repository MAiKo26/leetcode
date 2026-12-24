class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        let output = [];

        let trie = createPreFixTree(words);

        console.log(trie);

        function dfs(i, j, trie) {
            const ch = board[i]?.[j];
            const next = trie.head.get(ch);
            if (!next) return; // visited, off board, or no match

            if (next.word) {
                output.push(next.word);
                delete next.word; // avoid duplicates
            }

            board[i][j] = "#"; // mark visited
            dfs(i + 1, j, next);
            dfs(i - 1, j, next);
            dfs(i, j + 1, next);
            dfs(i, j - 1, next);
            board[i][j] = ch; // backtrack
        }

        for (let i = 0; i < board.length; i++)
            for (let j = 0; j < board[0].length; j++)
                dfs(i, j, trie);


        return output

        function createPreFixTree(words){
            let trie = new PrefixTree();
            
            for (let i = 0 ; i < words.length ; i++){
                trie.insert(words[i]);
            }

            return trie      
        }
    }

    
}


class PrefixTree {
    constructor(endOfWord=false) {
        this.head = new Map();
        this.endOfWord = endOfWord;
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
    let node = this;
    for (const ch of word) {
        if (!node.head.has(ch)) node.head.set(ch, new PrefixTree());
        node = node.head.get(ch);
    }
    node.endOfWord = true;
    node.word = word; // the original string, never modified
}

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        const curr = this.head;
        const eow = this.endOfWord;
        word = word.split("");

        function recursiveSearch(word,curr,eow){
            // console.log(curr)
            if (word.length == 0 && eow) return true
            if (word.length == 0) return false
            let key = word.shift();
            // console.log(word)
            // console.log(eow)
            let newCurr = curr.get(key)
            if (!newCurr) return false

            // console.log("---")

            return recursiveSearch(word,newCurr.head,newCurr.endOfWord)
        }


         return recursiveSearch(word,curr,eow)
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {

        const curr = this.head;
        let word = prefix.split("");

        function recursiveSearch(word,curr){
            if (word.length == 0) return true
            let key = word.shift();
            let newCurr = curr.get(key)
            if (!newCurr) return false


            return recursiveSearch(word,newCurr.head)
        }


        return recursiveSearch(word,curr)
    }
}
