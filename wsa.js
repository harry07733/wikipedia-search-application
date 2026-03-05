let searchInputEl = document.getElementById("searchInput");
let spinnerEl = document.getElementById("spinner");
let searchResultsEl = document.getElementById("searchResults");

function createAndAppendSearchResult(result) {
    let { link, title, description } = result;

    // Creating result item
    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("mb-5");

    // Creating title element
    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    titleEl.classList.add("text-[22px]", "hover:underline", "text-[#007bff]");
    resultItemEl.appendChild(titleEl);
    searchResultsEl.appendChild(resultItemEl);

    // Creating break element
    let titleBreakEl = document.createElement("br");
    resultItemEl.appendChild(titleBreakEl);

    // Creating URL element
    let urlEl = document.createElement("a");
    urlEl.classList.add("text-[#006621]", "no-underline");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    resultItemEl.appendChild(urlEl);

    // Creating description element
    let descriptionEl = document.createElement("p");
    descriptionEl.classList.add("text-[#444444]", "text-sm", "mt-1");
    descriptionEl.textContent = description;
    resultItemEl.appendChild(descriptionEl);
}

function displayResults(search_results) {
    for(let result of search_results){
        createAndAppendSearchResult(result);
    }
    spinnerEl.classList.toggle("d-none");
}

function searchWikipedia(event) {
    if(event.key === "Enter"){
        spinnerEl.classList.toggle("d-none");
        searchResultsEl.textContent = "";
        let searchInput = searchInputEl.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;
        let options = {
            method : "GET"
        };
        fetch(url, options)
        .then(function(response){
            return response.json();
        })
        .then(function(jsonData){
            let { search_results } = jsonData;
            console.log(search_results);
            displayResults(search_results);
        });
    }
}
searchInputEl.addEventListener("keydown", searchWikipedia);