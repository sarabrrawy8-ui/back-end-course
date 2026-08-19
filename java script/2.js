
let changabelvariable ;
var undefinedvariable ;

changabelvariable = 5;
undefinedvariable = 7;


console.log(undefinedvariable)
console.log(changabelvariable)


console.log(5==5)
console.log(5=="5")
console.log(1==true)
console.log(5===5)
console.log(5==="5")
console.log(5===true)



for (let i = 0 ; i < 5 ; i ++){
    console.log( ' Iteration: ', i);

}

for (let i = 10 ; i > 0 ; i --){ 
    console.log( ' Iteration: ', i);

}

//tasks
for (let i =0  ; i <= 20 ; i++){
    if (i %2 !=0)
          console.log( i);

}
for (let i =0  ; i <= 20 ; i+=2){
    if (i %2 !=0)
        console.log( i);

}

for (let i =100  ; i>-1 ; i--){
    if (i %3 == 0 )
        console.log( i);

}


for (let i =4  ; i >= -3.5 ; i-=1.5){
    console.log( i);
}    


let sum = 0;
for(let i=1 ; i<10 ; i++){
    sum+=i
}
console.log("The sum is " , sum)



let factorial = 1;
for(let i=1 ; i<13 ; i++){
    factorial*=i
}
console.log(factorial)



