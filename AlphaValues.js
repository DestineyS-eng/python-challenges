function high(x){
    let x2=x.split(" ");
    const alpha=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
    let word="";
    let max=0;
    for(let i=0; i<x2.length; i++){
        let total=0;
        for(const letter of x2[i]){
            for(let j=0; j<alpha.length; j++){
                if(letter===alpha[j]){
                    total+=(j+1);
                }
            }
        } 
        if (total>max){
        max=total;
        word=x2[i];
        }
    }
    return word;
}
