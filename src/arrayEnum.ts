let chaiarray:string[]=["masala","simple"]
type chai={
  name:string,
  price:number

}
let arr:chai[]=[{name:"prince",price:2},{name:"ok",price:5}]

let brr:Array<chai>=[{name:"prince",price:2},{name:"ok",price:5}]

let crr:Array<number>=[1,2,3,4,5]


//Readonly arrays
let temparr:readonly string[]=["my","name","is","prince"]
//now it cant me modified,, no push pop

//tuples ->fixed format arrays, we know exactly how many elements will be there
//and we also define type of each element in the array
let temptuple:[string,number,number]=["prince",1,4]
let tuple2:[string,number,boolean?]=["prince",1]

//named tuple

let tuple3:[name:string,price:number]=["prince",7]

let t:[string,number]=["prince",1]
t.push("ok") //tuples are arrays only so we can push values

//ENUM

enum cupsize{
  SMALL="small",
  MEDIUM="medium",
  LARGE="large"
}

let size=cupsize.LARGE

function chai(item:cupsize){

}
chai(cupsize.LARGE)

//haterogenous enum
enum randomEnum{
  ID=1,
  NAME="prince"
}

const enum a{
  sugar=1 
}

