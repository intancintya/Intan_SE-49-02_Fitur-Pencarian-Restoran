
function hitungWaktuPencarian(searchFunction, data, keyword) {

    const targetDurasi = 50; 
    const ukuranBatch = 1000;

    

    for (let i = 0; i < 100; i++) {
        searchFunction(data, keyword);
    }

    let totalPengulangan = 0;
    let result;

    const startTime = performance.now();

    let elapsedTime = 0;

    while (elapsedTime < targetDurasi) {

        for (let i = 0; i < ukuranBatch; i++) {

            result = searchFunction(data, keyword);

        }

        totalPengulangan += ukuranBatch;

        elapsedTime = performance.now() - startTime;

    }

   
    const averageExecutionTime =
        elapsedTime / totalPengulangan;

    return {

        executionTime: averageExecutionTime,

        comparisons: result.comparisons,

        found: result.found

    };

}




const dataSize = [100, 500, 1000, 2000, 4000, 6000];


// Mengambil dan mengurutkan data
function ambilDataPengujian(size) {

    const dataAsli = window.restaurants.slice(0, size);

    const sortingStartTime = performance.now();

    const dataTerurut = insertionSort(dataAsli);

    const sortingEndTime = performance.now();

    return {
        dataAsli: dataAsli,
        dataTerurut: dataTerurut,
        sortingTime: sortingEndTime - sortingStartTime
    };
}



function createTestScenario(dataAsli, dataTerurut) {

    const middleOriginal =
        Math.floor(dataAsli.length / 2);

    const middleSorted =
        Math.floor((dataTerurut.length - 1) / 2);

    const quarterSorted =
        Math.floor(dataTerurut.length / 4);

    return {

        bestCase: {
            linear: dataAsli[0].restaurantName,
            binary: dataTerurut[middleSorted].restaurantName
        },

        averageCase: {
            linear: dataAsli[middleOriginal].restaurantName,
            binary: dataTerurut[quarterSorted].restaurantName
        },

        worstCase: {
            linear: "RESTORAN_TIDAK_ADA_1234",
            binary: "RESTORAN_TIDAK_ADA_1234"
        }

    };
}


function linearSearchTest(data, keyword) {

    const result = linearSearch(data, keyword);

    return {
        found: result.index !== -1,
        comparisons: result.comparisons
    };
}



function binarySearchTest(data, keyword) {

    return Search(data, keyword);
}



function runAllTests() {

    const results = [];

    for (const size of dataSize) {

        const dataset = ambilDataPengujian(size);

        if (dataset.dataAsli.length !== size) {
            throw new Error(
                "Data tidak mencukupi untuk ukuran " + size
            );
        }

        const scenarios = createTestScenario(
            dataset.dataAsli,
            dataset.dataTerurut
        );

        for (const scenarioName of [
            "bestCase",
            "averageCase",
            "worstCase"
        ]) {

            const scenario = scenarios[scenarioName];


            
            const linearResult = hitungWaktuPencarian(
                linearSearchTest,
                dataset.dataAsli,
                scenario.linear
            );

            results.push({
                dataSize: size,
                scenario: scenarioName,
                algorithm: "Linear Search",
                executionTime: linearResult.executionTime,
                comparisons: linearResult.comparisons,
                found: linearResult.found,
                sortingTime: dataset.sortingTime
            });


            const binaryResult = hitungWaktuPencarian(
                binarySearchTest,
                dataset.dataTerurut,
                scenario.binary
            );

            results.push({
                dataSize: size,
                scenario: scenarioName,
                algorithm: "Binary Search",
                executionTime: binaryResult.executionTime,
                comparisons: binaryResult.comparisons,
                found: binaryResult.found,
                sortingTime: dataset.sortingTime
            });

        }
    }

    return results;
}


window.runAllTests = runAllTests;

