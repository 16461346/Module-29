const tax=(num1=0,num2=0)=> num1*num2/100;
let result=tax(10014565,50).toFixed(3);
console.log(result);

//single paramiter 
const half=(x)=> x/2;
console.log(half(100));

//single paramiter Use difarent 
const half2 = y => y/3;
console.log(half2(100));

//Array er Moddhe theke amra je-kono  nirdistho index er man pete
const arry = z => z[5];
const arrynumber=arry([25,6,52,42,62,100,42]);
console.log(arrynumber);

//Anonymes Function
document.getElementById('btn-click').addEventListener('click', ()=>{

})
