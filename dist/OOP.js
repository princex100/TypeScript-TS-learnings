"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class chai {
    flavour;
    name;
    constructor(flavour, name) {
        this.flavour = flavour;
        this.name = name;
    }
}
let chai1 = new chai("ok", "prince");
chai1.flavour = "new";
class person {
    //ACCESS MODIFIERS
    name;
    age;
    reveal() {
        return this.age;
    }
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
let a = new person("prince", 22);
class factory {
    boxNumber;
    constructor() {
        this.boxNumber = 1;
    }
}
class createbox extends factory {
    reveal() {
        return this.boxNumber;
    }
    createBox() {
        this.boxNumber += 1;
        return "box created.";
    }
}
let createboxobj = new createbox();
createboxobj.createBox();
createboxobj.createBox();
createboxobj.createBox();
createboxobj.createBox();
createboxobj.createBox();
console.log(createboxobj.reveal());
//# sourceMappingURL=OOP.js.map