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
        word = word.split("");

        let key = word.shift();

        if (!this.head.has(key)) {
            // console.log("key : "+key + " word length bool : "+ (word.length == 0))
            this.head.set(key, new PrefixTree((word.length == 0)));
        }
        if (word.length == 0){
            // console.log("world length is 0")
            this.endOfWord = true;
        }
        // console.log(this.endOfWord);
        const curr = this.head.get(key);

        function recusiveSearch(curr,word){
            const key = word.shift();

            if (!curr.head.has(key)){
                curr.head.set(key,new PrefixTree());
            }

            let newCurr = curr.head.get(key);

            if (word.length == 0) {
                newCurr.endOfWord = true;
                return
            }

            recusiveSearch(newCurr,word)
        }

        recusiveSearch(curr,word)

    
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
