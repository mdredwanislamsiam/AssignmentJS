var friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];

const bigname = (names) => {
    let mxname = names[0]; 
    for (let i = 0; i < names.length; i++){
        if (mxname.length < names[i].length) {
            mxname = names[i]; 
        }
    }
    return mxname; 
}

console.log(bigname(friends))