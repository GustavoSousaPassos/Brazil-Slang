const SCRIPT_URL = document.currentScript.src;
const JSON_URL = new URL("search-index.json", SCRIPT_URL); // js/search-index.json
const HTML_BASE = new URL("../html/", SCRIPT_URL);

document.addEventListener("DOMContentLoaded", () => {
    const inputContent = document.querySelector(".nav-bar");
    const results = document.getElementById("results");

    let listData = [];

    fetch(JSON_URL)
    .then(response => response.json())
    .then(data => {
        listData = data;
    }).catch(error => console.log("Error: ", error));
    
    inputContent.addEventListener("input", function(){
        const query = this.value.toLowerCase().trim();

        results.innerHTML = "";

        if(query.length === 0)
        {
            results.style.display = "none";
            return;
        }

        const filteredResults = listData.filter(item => 
            item.word.toLowerCase().includes(query)
        )

        filteredResults.sort((a, b) =>{
            const wordA = a.word.toLowerCase();
            const wordB = b.word.toLowerCase();

            const startsA = wordA.startsWith(query);
            const startsB = wordB.startsWith(query);

            if(startsA && !startsB) return -1;
            if(!startsA && startsB) return 1;

            return wordA.localeCompare(wordB);
        })

        if(filteredResults.length > 0)
        {
            results.style.display = "block";

            filteredResults.forEach(item => {
                const li = document.createElement("li");
                const link = new URL(item.url, HTML_BASE).href;
                li.innerHTML = `<a href="${link}"><strong>${item.word}</strong></a>`;
                results.appendChild(li);
            })
        }

        results.addEventListener("click", () => {
            results.style.display = "none";
        })
        /*
        inputContent.addEventListener("keydown", (event) => {
            const itemLi = document.querySelector("#results li");
            const nameKey = event.key;

            if(nameKey === "ArrowDown" && itemLi)
                inputContent.value = itemLi.innerText;
        })*/
    })
})