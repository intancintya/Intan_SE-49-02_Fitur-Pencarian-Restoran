function linearSearch(data, keyword){
    let i = 0;
    let comparisons = 0;
    
    const searchKeyword = keyword.toLowerCase().trim();

    while(i < data.length){
        comparisons++;

        const restaurantName = data[i].restaurantName.toLowerCase().trim();

        if(restaurantName === searchKeyword){
            return{ index: i, comparisons: comparisons};
        }
        
        i = i + 1;
    }

    return{ index: -1, comparisons: comparisons};

}

window.linearSearch = linearSearch;