document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector(".searchForm");
    const inputDataContainer = document.querySelector("#searchInput");
    const searchResultsContainer = document.querySelector(".searchResults");
    const searchButton = document.getElementById("searchBtn");
    const showMorebtn = document.getElementById("showMoreBtn");

    let inputData = "";
    let page = 1;

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        inputData = inputDataContainer.value;
        searchResultsContainer.innerHTML = "";
        await searchImages();
    })

    showMorebtn.addEventListener('click', async function () {
        await searchImages();
        // let noOfPages = data.total_pages;
        // for (let i = 0; i < noOfPages; i++) {
        //     page = i;
        //     console.log(page);
        // }
        page++;
    })
           
    async function searchImages () {
            const accessKey = "RZEIOVfPhS7vMLkFdd2TSKGFBS4o9_FmcV1Nje3FSjw";
            const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;

            try {
                //get data in json
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const data = await response.json();
                console.log(data);


                if (page === 1) {
                    searchResultsContainer.innerHTML = "";
                }

                const results = data.results;
                console.log(results);

                results.forEach((result) => {
                    //create div for storing results
                    const imgWrapper = document.createElement('div');
                    imgWrapper.classList.add('searchResult', 'container-fluid', 'row', 'imageWrap', 'm-2', 'col-4', 'justify-content-center');

                    //create  div for holding images
                    const image = document.createElement('img');
                    image.classList.add('rounded-3', 'imgObject')
                    image.src = result.urls.small;
                    image.alt = result.alt_description;

                    //create link element
                    const imageLink = document.createElement('a');
                    imageLink.href = result.links.html;
                    imageLink.textContent = result.alt_description;
                    imageLink.target = "_blank";

                    imgWrapper.appendChild(image);
                    image.appendChild(imageLink);
                    searchResultsContainer.appendChild(imgWrapper);
                });

                if (results.length > 0){
                    showMorebtn.style.display = 'block';
                }else {
                    showMorebtn.style.display = 'none';
                }
                page++;
            } catch (error) {
                console.log('Error fetching data', error);
            }     
        }

    searchImages();
})
