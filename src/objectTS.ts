
let tea:{type:string,flavour:string,milk:number}={
  type:"ok",
  flavour:"mint",
  milk:10
}

let obj:{
  name:string,
  type:string,
  num:number
}

obj={
  name:"prince",
  type:"ok",
  num:34
}

//-------------------------------------------
type cup={
  size:string,
}

let smallcup:cup={size:"200ml"}
let bigcup={size:"500ml",material:"ok"}
//here ts check that does bigcup has bare minimum properties of cup ,if yes then copy it,
smallcup=bigcup

//but this will not work here

// let medcup:cup={size:"200ml",material"ok"}

//ts applies excess property check here


type item={
  name:string,
  quantity:number
}
type address={
  street:string
}

type order={
  id:string,
  items:item[],//items will have objects having types specified in item type
  addresses:address
  
}

//------------------------------------

 //partial and required

 type chaioptions={
  name:string,
  milk:number,
  water:number
 }
//partial se kuch ya empty parameters bhi de sakte ho
// if kuch paas karne ho to partial use karo par hone inhi types ke chahiye
 function chai(item:Partial<chaioptions>){

 }
 chai({})


 type chaioptions2={
  name:string,
  milk?:number,
 
 }
 //if sare properties chahiye to required use karo
 function chai2(item:Required<chaioptions2>){

 }
chai2({name:"prince",milk:200})
