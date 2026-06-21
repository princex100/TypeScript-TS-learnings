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
