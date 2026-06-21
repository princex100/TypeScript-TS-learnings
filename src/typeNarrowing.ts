//type narrowing

function hello(num:number|string){
  if(typeof num==="string"){
      return `hello ${num}`
  }
  return num
}
// we narrowed down the broader types to either string or number based on if condition

function greet(msg?:string|boolean){
  if(msg&&typeof msg==="string"){
    return `${msg}`
  }
  else if(msg&&typeof msg==="boolean"){
    return "boolean msg"
  }
  return "no msg"
}

class kulhadchai{
  serve(){
    return "serving kulhad chai"
  }
}

class cutting{
  cuttingserve(){
    return "serving cutting chai"
  }
}


function servchai(chai:kulhadchai|cutting){
   if(chai instanceof kulhadchai){
    return chai.serve()
   }
   else{
    return chai.cuttingserve()
   }
}

servchai(new kulhadchai())

// custom type
type chaiorder={
  type:string,
  sugar:number
}

// if this function return true then the obj is treated as chaiorder (type predicate)

function ischaiorder(obj:any):obj is chaiorder{
   return obj!==null&&
     typeof obj==="object"&&
     typeof obj.type==="number"&&
     typeof obj.sugar==="string"
}


function servechai(item:chaiorder|string){
  //this if is a gaurd ,, safety that the item is surely an chaiorder object
  if(ischaiorder(item)){
     console.log(item.sugar)
  }
  
}

servechai({
  type:"prince",
  sugar:1
})

//custom types
type masalachai={type:"masala",amount:number}
type simplechai={type:"simple",amount:number}
type superchai={type:"super",self:number}

//chai type can only be of these 3 types
type chai=masalachai|superchai|simplechai

//item should be surely of chai type
function Chai(item:chai):string{
  switch (item.type) {
    case "masala":
      return "masala"
      break;
    case "super":
      return "super"
      break
    case "simple":
      return "simple"
      break
   
  } 
}

Chai({
  type:"super",
  self:22 
})
 
