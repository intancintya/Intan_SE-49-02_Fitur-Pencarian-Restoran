
const restaurantInput = document.getElementById("restaurantName");
const algorithmSelect = document.getElementById("algorithm");
const searchButton = document.getElementById("searchButton");
const searchResult = document.getElementById("searchResult");


const searchStrategies = {

    linear: {
        name: "Linear Search (Iteratif)",

        search: function (keyword) {

            return linearSearch(
                window.restaurants,
                keyword
            );

        }
    },

    binary: {
        name: "Binary Search (Rekursif)",

        search: function (keyword) {

            return Search(
                window.sortedRestaurants,
                keyword
            );

        }
    }


};


searchButton.addEventListener("click", function () {

    const keyword = restaurantInput.value.trim();


    if (keyword === "") {

        searchResult.textContent =
            "Masukkan nama restoran terlebih dahulu.";

        return;
    }

    if (!window.restaurants || window.restaurants.length === 0) {

        searchResult.textContent =
            "Dataset belum siap. Silakan coba lagi.";

        return;
    }

if (algorithmSelect.value === "binary") {

    if (!window.sortedRestaurants) {

        window.sortedRestaurants =
            MengurutkanData(window.restaurants);

    }

}
    

    const selectedAlgorithm = algorithmSelect.value;

    const selectedStrategy =
        searchStrategies[selectedAlgorithm];


    if (!selectedStrategy) {

        searchResult.textContent =
            "Algoritma tidak tersedia.";

        return;
    }

    const startTime = performance.now();

    const searchResultData =
        selectedStrategy.search(keyword);

    const endTime = performance.now();


    const index = searchResultData.index;

    const result = {

        found: index !== -1,

        data: index !== -1
            ? (
                selectedAlgorithm === "linear"
                    ? window.restaurants[index]
                    : window.sortedRestaurants[index]
              )
            : null,

        comparisons: searchResultData.comparisons,

        executionTime: endTime - startTime

    };


    searchResult.innerHTML = "";


    const heading = document.createElement("h3");

    heading.textContent = result.found
        ? "Restoran ditemukan!"
        : "Restoran tidak ditemukan!";

    searchResult.appendChild(heading);


 

    if (result.found) {

        const details = [
            ["Nama", result.data.restaurantName],
            ["Kota", result.data.city],
            ["Cuisines", result.data.cuisines]
        ];

        for (const detail of details) {

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");

            strong.textContent = detail[0] + ": ";

            paragraph.appendChild(strong);

            paragraph.appendChild(
                document.createTextNode(detail[1] || "-")
            );

            searchResult.appendChild(paragraph);
        }

    } else {

        const paragraph = document.createElement("p");

        paragraph.textContent =
            'Nama restoran "' + keyword +
            '" tidak ditemukan dalam dataset.';

        searchResult.appendChild(paragraph);
    }


    const separator = document.createElement("hr");

    searchResult.appendChild(separator);


    const information = [

        ["Algoritma", selectedStrategy.name],

        ["Jumlah Perbandingan", result.comparisons],

        [
            "Waktu Eksekusi",
            result.executionTime.toFixed(6) + " ms"
        ],

        [
            "Waktu dalam detik",
            (result.executionTime / 1000).toFixed(9) + " detik"
        ],

        [
            "Status",
            result.found ? "Ditemukan" : "Tidak ditemukan"
        ]

    ];


    for (const item of information) {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = item[0] + ": ";

        paragraph.appendChild(strong);

        paragraph.appendChild(
            document.createTextNode(String(item[1]))
        );

        searchResult.appendChild(paragraph);
    }

});



