const {add}  = require('./calculator');

test('it should return 0 when passed an empty string', () =>{
 
    const result = add("");
    const expected = 0;
    expect(result).toBe(expected);
})

test('it should return the number itself when passed a single value', () =>{
    const result = add("1");
    const expected = 1;
    expect(result).toBe(expected);
})

test('it should add the input value seperated by comma', () => {
    const result = add ("1,2");
    const expected = 3;
    expect(result).toBe(expected);
})

test('it should add unknown number of inputs', () =>{
    const result = add("1,200,15,15,29,39,348,35,84");
    const expected = 766;
    expect(result).toBe(expected);
})

test('it should handle newlines between numbers and delimiters', () => {
    const result = add("1,2\n3,10");
    const expected = 16;
    expect(result).toBe(expected);
})

test('it should handle custom delimiters',() =>{
    const result = add("//:\n1:2");
    const expected = 3;
    expect(result).toBe(expected);
})