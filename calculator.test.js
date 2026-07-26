const {add}  = require('./calculator');

test('it should return 0 when passed an empty string', () =>{
 
    const result = add("");
    const expected = 0;
    expect(result).toBe(expected);
})