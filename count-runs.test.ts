import { expect, test } from 'vitest';
import { countRuns } from './count-runs';
test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});
test('handle four bit', function(){
    expect(countRuns("0000")).toEqual([{bit: "0", count:4}])
})
test('Run each bit in order', function(){
    expect(countRuns("1010")).toEqual([
        {bit: '1', count:1},
        {bit: '0', count:1},
        {bit: '1', count:1},
        {bit: '0', count:1},
    ])
})
test('handle single bit', function() {
    expect(countRuns("1")).toEqual([{bit:"1", count: 1}])
})
test('empty array for empty string', function(){
    expect(countRuns("")).toEqual([])
})