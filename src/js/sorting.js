function insertionSort(data){
    const sortedData = [...data];

    let pass = 1;

    while(pass <= sortedData.length - 1){
        let i = pass;
        const temp = sortedData[pass];
        const tempName = temp.restaurantName.trim().toLowerCase();

        while(i > 0 && tempName < sortedData[i-1].restaurantName.trim().toLowerCase()){
            sortedData[i] = sortedData[i-1];
            i= i-1;
        }

        sortedData[i] = temp;
        pass = pass + 1;
    }

    return sortedData;
}

window.insertionSort= insertionSort;
