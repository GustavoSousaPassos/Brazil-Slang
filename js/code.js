document.addEventListener("DOMContentLoaded", () => {
    const inputContent = document.querySelector(".nav-bar");
    const results = document.getElementById("results");

    let listData = [];

    fetch("../js/search-index.json")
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
        );

        if(filteredResults.length > 0)
        {
            results.style.display = "block";

            filteredResults.forEach(item => {
                const li = document.createElement("li");

                li.innerHTML = `<a href="${item.url}"><strong>${item.word}</strong></a>`;
                results.appendChild(li);
            })
        }
    })
})