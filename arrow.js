add (25,25);
//Function Declaration eitake diclare korar age Call kora jay
function add (num1=0, num2=0){
    let addition =num1+num2;
    console.log(addition);
}


//function Expration Declare korar age Call kora jay na 
const Addition=function(n1=0,n2=0){
    const result=n1+n2;
    return result;
}
console.log(Addition(17,));

//Arrow Function Use Ouporer 2 Tar Misrone Toiry
const add2=(s1=0, s2=0) => s1+s2;
console.log(add2(0,52));

//MultiLine Arrow Function 
const add3=(m1=0,m2=0)=>{
    let dubbelm1=m1**2;
    let dubbelm2=m2**2;
    let result3=dubbelm1+dubbelm2;
    return result3;
}
console.log(add3(5,5));
