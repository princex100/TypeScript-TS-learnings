   class chai{
    flavour:string
    name:string

    constructor(flavour:string,name:string){
      this.flavour=flavour
      this.name=name
    }
   }

let chai1=new chai("ok","prince")
chai1.flavour="new"

class person{

  //ACCESS MODIFIERS
  public name:string
  private age:number

  reveal(){
    return this.age
  }
  constructor(name:string,age:number){
    this.name=name
    this.age=age
  }
  
}

let a=new person("prince",22)


class factory{
  protected boxNumber:number
  readonly name="factoryone"

  constructor(){
    this.boxNumber=1
  }

}

class createbox extends factory{

  reveal(){
    return this.boxNumber
  }

  createBox(){
    this.boxNumber+=1
    return "box created."
  }
}

let createboxobj=new createbox()
createboxobj.createBox()
createboxobj.createBox()
createboxobj.createBox()
createboxobj.createBox()
createboxobj.createBox()

console.log(createboxobj.reveal());



//Getters and Setters
class temp{
  private _name:string="name"

  constructor(){

  }

  get name(){
    return this._name
  }

  set name(name:string){
    this.name=name
  }
}

let obj=new temp();
obj.name="prince"


//statuc keyword
//access properties and methods directly using classname
class ekchai{
  static shopname:string="shop1"

  constructor(public flavor:string){
    this.flavor=flavor
  }

}
ekchai.shopname//using classname
let k=new ekchai("ok")

//abstract classes
abstract class classone{
    abstract makechai():void
}

class child extends classone{
  makechai(): void {
     console.log("making chai");
     
  }
}
