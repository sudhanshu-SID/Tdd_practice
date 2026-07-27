function add(numbers) {
    if(numbers === "") return 0;
    
    let delimiter = /[,\n]/;
    
    if(numbers.startsWith('//')){
        const part = numbers.split('\n');
        const customdelimiter = part[0].substring(2);
        delimiter = new RegExp(customdelimiter);
        numbers = part[1];
    }
    const numArray = numbers.split(delimiter);
    return numArray.reduce((sum,current) => sum + parseInt(current),0);
    }               



module.exports = {add};
