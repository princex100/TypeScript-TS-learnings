
//union
let variable:number| string=1

let apirequestStatus:"pending"|"success"="pending" //string literals , only these values are allowed
   

//any
let values:number[] =[1,2,3,4]

// let temp;    -->> any type .. its dangerous and bad practice

let temp:number|undefined  

for(let i of values){
  if(i===1){
    temp=i
  }
}

console.log(temp)