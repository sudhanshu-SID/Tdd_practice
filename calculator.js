function add(numbers) {
    if(numbers === "") return 0;
    
    const numArray = numbers.split(/[,|\n]/);  // using RegEx
    return numArray.reduce((sum,current) => sum + parseInt(current),0);
    }               



module.exports = {add};
