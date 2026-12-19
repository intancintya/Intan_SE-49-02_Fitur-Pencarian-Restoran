
// ==========================================
// 1. ELEMEN HTML
// ==========================================

const searchPageButton =
    document.getElementById("searchPageButton");

const testingPageButton =
    document.getElementById("testingPageButton");

const searchPage =
    document.getElementById("searchPage");

const testingPage =
    document.getElementById("testingPage");

const runTestButton =
    document.getElementById("runTestButton");

const sizeFilter =
    document.getElementById("sizeFilter");

const testTableBody =
    document.getElementById("testTableBody");

const testStatus =
    document.getElementById("testStatus");

const sortingInfo =
    document.getElementById("sortingInfo");

console.log("CEK NAVIGASI:");
console.log("Tombol pencarian:", searchPageButton);
console.log("Tombol pengujian:", testingPageButton);
console.log("Halaman pencarian:", searchPage);
console.log("Halaman pengujian:", testingPage);
// ==========================================
// 2. NAVIGASI DUA HALAMAN
// ==========================================

searchPageButton.addEventListener("click", function () {

    searchPage.hidden = false;
    testingPage.hidden = true;

    searchPageButton.classList.add("active");
    testingPageButton.classList.remove("active");

});


testingPageButton.addEventListener("click", function () {

    searchPage.hidden = true;
    testingPage.hidden = false;

    searchPageButton.classList.remove("active");
    testingPageButton.classList.add("active");

    // Gambar ulang grafik setelah halaman dibuka
    if (window.hasilPengujian) {
        tampilkanSemuaGrafik();
    }

});


// ==========================================
// 3. MENJALANKAN BENCHMARK
// ==========================================

runTestButton.addEventListener("click", function () {

    if (!window.restaurants || window.restaurants.length < 6000) {

        testStatus.textContent =
            "Dataset belum siap atau jumlah data kurang dari 6.000.";

        return;

    }

    try {

        if (typeof window.runAllTests !== "function") {
            throw new Error("Fungsi pengujian belum tersedia.");
        }

        window.hasilPengujian = window.runAllTests();

        if (window.hasilPengujian.length !== 36) {
            throw new Error(
                "Jumlah hasil pengujian tidak sesuai. Seharusnya 36."
            );
        }

        testStatus.textContent =
            "Pengujian berhasil! Total hasil: " +
            window.hasilPengujian.length +
            " pengujian.";

        tampilkanTabel();
        tampilkanSemuaGrafik();
        tampilkanWaktuSorting();

    } catch (error) {

        testStatus.textContent =
            "Pengujian gagal: " + error.message;

        console.error(error);

    }

});


// ==========================================
// 4. FILTER UKURAN DATA
// ==========================================

function filterUkuranData(results) {

    const selectedSize = sizeFilter.value;

    if (selectedSize === "all") {
        return results;
    }

    return results.filter(function (item) {

        return item.dataSize === Number(selectedSize);

    });

}


// ==========================================
// 5. MENAMPILKAN TABEL
// ==========================================

function tampilkanTabel() {

    const results = filterUkuranData(
        window.hasilPengujian
    );

    testTableBody.innerHTML = "";

    const sizes = [
        ...new Set(results.map(item => item.dataSize))
    ].sort((a, b) => a - b);

    const scenarios = [
        "bestCase",
        "averageCase",
        "worstCase"
    ];

    const algorithms = [
        "Linear Search",
        "Binary Search"
    ];

    for (const size of sizes) {

        const row = document.createElement("tr");

        // Kolom ukuran dataset
        const sizeCell = document.createElement("td");

        sizeCell.textContent = size;

        row.appendChild(sizeCell);


        // Kolom setiap algoritma dan skenario
        for (const algorithm of algorithms) {

            for (const scenario of scenarios) {

                const item = results.find(function (result) {

                    return result.dataSize === size &&
                        result.algorithm === algorithm &&
                        result.scenario === scenario;

                });

                const comparisonCell =
                    document.createElement("td");

                const timeCell =
                    document.createElement("td");

                if (item) {

                    comparisonCell.textContent =
                        item.comparisons;

                        console.log(
    item.algorithm,
    item.scenario,
    "Waktu asli (ms):",
    item.executionTime
);
                    timeCell.textContent =(item.executionTime / 1000).toFixed(9);

                } else {

                    comparisonCell.textContent = "-";
                    timeCell.textContent = "-";

                }

                row.appendChild(comparisonCell);
                row.appendChild(timeCell);

            }

        }

        testTableBody.appendChild(row);

    }

}


// ==========================================
// 6. MENAMPILKAN WAKTU SORTING
// ==========================================

function tampilkanWaktuSorting() {

    const results = filterUkuranData(
        window.hasilPengujian
    );

    const sizes = [
        ...new Set(results.map(item => item.dataSize))
    ].sort((a, b) => a - b);

    sortingInfo.innerHTML = "";

    for (const size of sizes) {

        const item = results.find(function (result) {

            return result.dataSize === size;

        });

        const paragraph = document.createElement("p");

        paragraph.textContent =
    size + " restoran: " +
    (item.sortingTime / 1000).toFixed(9) + " detik";

        sortingInfo.appendChild(paragraph);

    }

}


// ==========================================
// 7. MENAMPILKAN TIGA GRAFIK
// ==========================================

function tampilkanSemuaGrafik() {

    tampilkanGrafik("bestCaseChart", "bestCase");

    tampilkanGrafik("averageCaseChart", "averageCase");

    tampilkanGrafik("worstCaseChart", "worstCase");

     tampilkanGrafikGabungan();
}


// ==========================================
// 8. FUNGSI PEMBUAT GRAFIK
// ==========================================

function tampilkanGrafik(canvasId, scenarioName) {

    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        console.error("Canvas tidak ditemukan:", canvasId);
        return;
    }

    const ctx = canvas.getContext("2d");

    // Filter berdasarkan skenario dan ukuran dataset
    const scenarioResults =
        window.hasilPengujian.filter(function (item) {

            return item.scenario === scenarioName;

        });

    const results = filterUkuranData(scenarioResults);

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (results.length === 0) {
        return;
    }


    // Memisahkan hasil kedua algoritma
    const linearData = results
        .filter(item => item.algorithm === "Linear Search")
        .sort((a, b) => a.dataSize - b.dataSize);

    const binaryData = results
        .filter(item => item.algorithm === "Binary Search")
        .sort((a, b) => a.dataSize - b.dataSize);


    // Mengambil ukuran dataset yang sedang dipilih
    const dataSizes = [
        ...new Set(results.map(item => item.dataSize))
    ].sort((a, b) => a - b);


    // Area grafik
    const left = 90;
    const right = 40;
    const top = 40;
    const bottom = 75;

    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;


    // Skala waktu
    const maxTime = Math.max(
        ...results.map(item => item.executionTime / 1000),
         0.000000001
    );

    const scaleMax = maxTime * 1.15;


    // ==================================
    // LABEL SUMBU
    // ==================================

    ctx.fillStyle = "#333";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "Ukuran Dataset (n)",
        left + chartWidth / 2,
        height - 15
    );

    ctx.save();

    ctx.translate(20, top + chartHeight / 2);
    ctx.rotate(-Math.PI / 2);

    ctx.fillText(
        "Waktu Eksekusi (s)",
        0,
        0
    );

    ctx.restore();


    // ==================================
    // GARIS GRID DAN LABEL Y
    // ==================================

    for (let i = 0; i <= 5; i++) {

        const value = scaleMax * i / 5;

        const y = top + chartHeight -
            (value / scaleMax) * chartHeight;

        ctx.strokeStyle = "#dddddd";

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();

        ctx.fillStyle = "#333";
        ctx.textAlign = "right";

        ctx.fillText(
            value.toFixed(12),
            left - 10,
            y + 4
        );

    }


    // ==================================
    // POSISI TITIK GRAFIK
    // ==================================

    function getX(index) {

        // Jika hanya satu ukuran data
        if (dataSizes.length === 1) {
            return left + chartWidth / 2;
        }

        return left +
            (index / (dataSizes.length - 1)) * chartWidth;

    }


    function getY(value) {

        return top + chartHeight -
            (value / scaleMax) * chartHeight;

    }


    // ==================================
    // LABEL SUMBU X
    // ==================================

    ctx.textAlign = "center";
    ctx.fillStyle = "#333";
    ctx.font = "14px Arial";

    for (let i = 0; i < dataSizes.length; i++) {

        ctx.fillText(
            dataSizes[i],
            getX(i),
            top + chartHeight + 22
        );

    }


    // ==================================
    // MENGGAMBAR GARIS ALGORITMA
    // ==================================

    function drawLine(data, color) {

        if (data.length === 0) {
            return;
        }

        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 3;

        ctx.beginPath();

        for (let i = 0; i < data.length; i++) {

            const index = dataSizes.indexOf(
                data[i].dataSize
            );

            const x = getX(index);
            const y = getY(data[i].executionTime / 1000);

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

        }

        // Garis hanya menghubungkan titik jika lebih dari satu
        if (data.length > 1) {
            ctx.stroke();
        }


        // Menggambar titik data
        for (const item of data) {

            const index = dataSizes.indexOf(
                item.dataSize
            );

            ctx.beginPath();

            ctx.arc(
                getX(index),
                getY(item.executionTime * 1000),
                6,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }

    }


    // Linear Search
    drawLine(linearData, "#2563eb");

    // Binary Search
    drawLine(binaryData, "#dc2626");

}


// ==========================================
// 9. GRAFIK GABUNGAN ENAM GARIS
// ==========================================

function tampilkanGrafikGabungan() {

    const canvas = document.getElementById(
        "combinedRunningTimeChart"
    );

    if (!canvas) {
        console.error("Canvas grafik gabungan tidak ditemukan");
        return;
    }

    const ctx = canvas.getContext("2d");

    const results = filterUkuranData(
        window.hasilPengujian
    );

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (results.length === 0) {
        return;
    }

    // Enam kombinasi algoritma dan skenario
    const series = [
        {
            algorithm: "Linear Search",
            scenario: "bestCase",
            color: "#2563eb"
        },
        {
            algorithm: "Linear Search",
            scenario: "averageCase",
            color: "#06b6d4"
        },
        {
            algorithm: "Linear Search",
            scenario: "worstCase",
            color: "#1e3a8a"
        },
        {
            algorithm: "Binary Search",
            scenario: "bestCase",
            color: "#dc2626"
        },
        {
            algorithm: "Binary Search",
            scenario: "averageCase",
            color: "#f97316"
        },
        {
            algorithm: "Binary Search",
            scenario: "worstCase",
            color: "#9333ea"
        }
    ];

    const dataSizes = [
        ...new Set(results.map(item => item.dataSize))
    ].sort((a, b) => a - b);

    // Mengambil data enam seri
    const datasets = series.map(function (item) {

        return {
            ...item,

            data: results
                .filter(result =>
                    result.algorithm === item.algorithm &&
                    result.scenario === item.scenario
                )
                .sort((a, b) =>
                    a.dataSize - b.dataSize
                )
        };

    });

    // Satuan detik
   // Menggunakan skala logaritmik
const executionTimes = results
    .map(item => item.executionTime / 1000)
    .filter(time => Number.isFinite(time) && time > 0);

if (executionTimes.length === 0) {
    return;
}

const minTime = Math.min(...executionTimes);
const maxTime = Math.max(...executionTimes);

let minLog = Math.floor(Math.log10(minTime));
let maxLog = Math.ceil(Math.log10(maxTime));

if (minLog === maxLog) {
    minLog--;
    maxLog++;
}

    // Area grafik
    const left = 100;
    const right = 40;
    const top = 40;
    const bottom = 75;

    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;

    // Posisi X
    function getX(index) {

        if (dataSizes.length === 1) {
            return left + chartWidth / 2;
        }

        return left +
            (index / (dataSizes.length - 1)) * chartWidth;

    }

    // Posisi Y
    function getY(value) {

    const safeValue = Math.max(
        value,
        Math.pow(10, minLog)
    );

    const logValue = Math.log10(safeValue);

    return top + chartHeight -
        ((logValue - minLog) / (maxLog - minLog))
        * chartHeight;

}

    // Label sumbu X
    ctx.fillStyle = "#333";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "Ukuran Dataset (n)",
        left + chartWidth / 2,
        height - 15
    );

    // Label sumbu Y
    ctx.save();

    ctx.translate(20, top + chartHeight / 2);
    ctx.rotate(-Math.PI / 2);

    ctx.fillText(
        "Waktu Eksekusi (detik)",
        0,
        0
    );

    ctx.restore();

    // Grid dan label Y
   for (let i = 0; i <= 5; i++) {

    const logValue =
        minLog + (maxLog - minLog) * i / 5;

    const value = Math.pow(10, logValue);

    const y = getY(value);

    ctx.strokeStyle = "#dddddd";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(width - right, y);
    ctx.stroke();

    ctx.fillStyle = "#333";
    ctx.textAlign = "right";

    ctx.fillText(
        value.toFixed(12),
        left - 10,
        y + 4
    );

}
    // Label sumbu X
    dataSizes.forEach(function (size, index) {

        ctx.fillStyle = "#333";
        ctx.textAlign = "center";

        ctx.fillText(
            size,
            getX(index),
            top + chartHeight + 22
        );

    });

    // Menggambar enam garis
    datasets.forEach(function (dataset,seriesIndex) {

        const data = dataset.data;

        if (data.length === 0) {
            return;
        }

        ctx.strokeStyle = dataset.color;
        ctx.fillStyle = dataset.color;
        ctx.lineWidth = 3;

        const lineStyles = [
    [],
    [8, 4],
    [3, 3],
    [8, 4],
    [3, 3],
    [2, 4]
];

ctx.setLineDash(lineStyles[seriesIndex]);

        ctx.beginPath();

        data.forEach(function (item, index) {

            const position = dataSizes.indexOf(
                item.dataSize
            );

            const x = getX(position);

            const y = getY(
                item.executionTime / 1000
            );

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

        });

        if (data.length > 1) {
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Titik data
        data.forEach(function (item) {

            const position = dataSizes.indexOf(
                item.dataSize
            );

            ctx.beginPath();

            ctx.arc(
                getX(position),
                getY(item.executionTime / 1000),
                5,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

    });

}


// ==========================================
// 9. EVENT FILTER UKURAN DATA
// ==========================================

sizeFilter.addEventListener("change", function () {

    if (window.hasilPengujian) {

        tampilkanTabel();

        tampilkanSemuaGrafik();

        tampilkanWaktuSorting();

    }

});


console.log("File visualisasi.js berhasil dimuat");
