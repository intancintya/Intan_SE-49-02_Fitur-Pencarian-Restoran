function MengurutkanData(data){
    return insertionSort(data);
}

function Search(data,keyword){
    const comparisons = { count: 0};
    const index = binarySearch(data, keyword, 0, data.length-1,comparisons);

    return {index: index, comparisons: comparisons.count};
}

function binarySearch(data, keyword,left,right,comparisons){
    const searchKeyword = keyword.toLowerCase().trim();

    if(left > right){
        return -1;
    }

    const mid = Math.floor((left + right)/2);

   
    const restaurantName = data[mid].restaurantName.toLowerCase().trim();
    comparisons.count++;

    if(restaurantName === searchKeyword){
        return mid;
    }

    if(searchKeyword < restaurantName){
        return binarySearch(data,keyword, left,mid - 1,comparisons);
    } else {
        return binarySearch(data,keyword, mid + 1,right,comparisons);
    }
    
}

    
window.binarySearch = binarySearch;
window.MengurutkanData = MengurutkanData;
window.Search = Search;


console.log("File binarySearch.js berhasil dimuat");