class WordDictionary {
    constructor(endOfWord=false) {
        this.head = new Map();
        this.endOfWord = endOfWord;

    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
                word = word.split("");

        let key = word.shift();

        if (!this.head.has(key)) {
            // console.log("key : "+key + " word length bool : "+ (word.length == 0))
            this.head.set(key, new WordDictionary((word.length == 0)));
        }
        if (word.length == 0){
            // console.log("world length is 0")
            this.endOfWord = true;
        }
        // console.log(this.endOfWord);
        const curr = this.head.get(key);

        function recusiveSearch(curr,word){
            if (word.length == 0) {
                curr.endOfWord = true;
                return
            } 
            const key = word.shift();

            if (!curr.head.has(key)){
                curr.head.set(key,new WordDictionary());
            }

            let newCurr = curr.head.get(key);

            if (word.length == 0) {
                newCurr.endOfWord = true;
                return
            }

            recusiveSearch(newCurr,word)
        }

        recusiveSearch(curr,word)

        // console.log(this.head);
        // console.log("----")

    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        // console.log("started search for word : "+word)

        const curr = this.head;
        const eow = this.endOfWord;
        word = word.split("");

        function recursiveSearch(word,curr,eow){
            // console.log("----")
            // console.log(curr)
            // console.log(word.length)
            // console.log(eow);
            if (word.length == 0 && eow) return true
            if (word.length == 0) return false
            let key = word.shift();
            // console.log("current key is "+ key)
            // console.log(word)
            // console.log(eow)
            if (key == "."){
                let arr = [];

                for (const value of curr.values()){
                    // console.log("the value is "+JSON.stringify(value))
                    arr.push(recursiveSearch(word.slice(),value.head,value.endOfWord))
                }

                if (curr.size === 0) arr.push(false)

                // console.log(arr);
            return  arr.includes(true)

            }
            let newCurr = curr.get(key)
            // console.log("The key " + key + " gave us a value of : " + newCurr);


            if (!newCurr) return false 
            

            return recursiveSearch(word,newCurr.head,newCurr.endOfWord)
        }


         return recursiveSearch(word,curr,eow)

    }
}
