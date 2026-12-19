function parseCSV(text){
    const rows =[];

    let row = [];
    let field ="";
    let inQuotes = false;

    for(let i = 0; i < text.length; i++){
        const char = text[i];
        const nextChar = text[i+1];

        if(char === '"'){
            if(inQuotes && nextChar === '"'){
                field += '"';
                i++;
            }else{
                inQuotes = !inQuotes;
            }
        } else if(char === "," && !inQuotes){
            row.push(field.trim());
            field = "";
        } else if(char === "\n" && !inQuotes){
            row.push(field.trim());
            rows.push(row);

            row = [];
            field = "";
        } else if( char !== "\r"){
            field += char;
        }

    }

    if(field.length > 0 || row.length > 0){
        row.push(field.trim());
        rows.push(row);
    }

    return rows;
}

window.restaurants = [];

async function loadDataset(){
    try{
        const response = await fetch("../dataset/zomato.csv");

        if(!response.ok){
            throw new Error("Dataset gagal dimuat");
        }

        const csvText = await response.text();

        const rows = parseCSV(csvText);

        const headers = rows[0].map(header => header.replace(/^\uFEFF/, "").trim());

        const nameIndex = headers.indexOf("Restaurant Name");
        const cityIndex = headers.indexOf("City");
        const cuisinesIndex = headers.indexOf("Cuisines");

        if(nameIndex === -1 || cityIndex === -1 || cuisinesIndex === -1){
            throw new Error("Kolom dataset tidak ditemukan");
        }

        window.restaurants = rows.slice(1).filter(row => row[nameIndex]).map(row => ({restaurantName: row[nameIndex], city: row[cityIndex], cuisines: row[cuisinesIndex]}));
       

        console.log("Dataset berhasil diolah!");
        console.log("Total restoran:", window.restaurants.length);
        console.log("Contoh data restoran:", window.restaurants.slice(0,5));
        
    
    }catch(error){
        console.error("Terjadi kesalahan:", error);
    }
}

loadDataset();