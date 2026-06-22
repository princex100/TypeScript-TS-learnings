interface chai{
  price:string,
  readonly name:string,
  sugar?:number
}

let makechai:chai={
   price:"10",
   name:"prince",
  //  sugar:2
}


//means there should be a function with this signature
//we can add more signatures,, so any function having this type can have any of the signatures
interface chaimethod{
   (name:string):void,
  //  (price:number):void,
   
}
let chaimake:chaimethod=(name:string):void=>{

}

interface temp{
  make(price:string):void,
  sell():void

}

let obj:temp={
  make(price:string){
    console.log(price)    
  },
  sell(){
    console.log("selling");
    
  }
}