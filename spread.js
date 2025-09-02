const numbers=[52,85,65,45,21,32,45];
console.log(numbers);
let max=Math.max(...numbers);
console.log(max);


const first=[1,2,3,4,5,6,7,8];
// const max1=Math.max(...first); Eita vul eita use kora jabe na
const max1=Math.max(...first);
console.log(first);
console.log(max1);

const second=[...first];
second.push(10);
const max2=Math.min(...second);
console.log(second);
console.log(max2);

const third=[...second,11,12,13];
console.log(third);
const max3=Math.max(...third);
console.log(max3);