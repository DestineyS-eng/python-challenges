function invert(array) {
    let arrs=[];
    for(const num of array){
        if (num>0){
            arrs.push(-num);
        }
        else{
            arrs.push(num-(num*2));
        }
    }
    return arrs;
}
