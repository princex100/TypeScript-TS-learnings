let response:any="42"

//type assertion ,, forcing variable to behave like some data type
let numeric:number=(response as string).length

type book={
  name:string
}

let bookstring='{"name":"book"}'

//forcefully saying that this parsed data matches the book type
let bookobj=JSON.parse(bookstring)as book

console.log(bookobj.name)//now name is accessible

let inputelem=document.getElementById("input") as HTMLInputElement



let variable:any="10"
variable=10
variable={}
variable.length

//unknown can accept any value,,it doesnt know the type yet,,  but it gives error when we try to access ,call methods or properties not according to type 

let a:unknown=10
a="10"
if(typeof a==="string"){
  console.log(a.length);
  
}

try {
  
} catch (error) {
  if(error instanceof Error){
     console.log(error.message)
  }
}



const data:unknown="value"
// const datastring:string=data  ERROR

//   unknown cannot be assigned to other type ,, as number can be assigned to string and .length will give error


//NEVER
//at last all the types of the role has been handeled ,, so 
type Role="admin"|"user"
function RedirectbasedOnRole(role:Role){
  if(role==="admin"){
    console.log("redirecting to admin dashboard");
    return
  }
  else if(role==="user"){

    console.log("redirecting to user dashboard");
    return
    
  }
  const x:never=role //never type
}


//making the type as common entity as it is used everywhere
type chaiorder={
  type:string,
  sugar:number,
  strong:boolean
}

function makechai(order:chaiorder){
   console.log(order);
   
}
function servechai(order:chaiorder){
   console.log(order);
   
}

//-------------------------------------

//class can only implement object type
//its better to use interface with classes :

// interface tea{
//   water:number,
//   milk:number
// }

type tea={
  water:number,
  milk:number
}
//here type and interface both will work as its of object type
class masalachai implements tea{
  water: number=100
  milk: number=50
}

//but when types are hardcoded values then use interface

interface cupsize{
  size:"small"|"large"
}

class chai implements cupsize{
    size: "small" | "large"="small"
}


// intersection
type a={
  size:number
}
type b={
  name:string
}
//& is used to combine 2 different types 
let c:a&b={
  size:1,
  name:"prince"
}


//readonly properties
type config={
  readonly name:string
}

let person:config={
  name:"prince"
}

