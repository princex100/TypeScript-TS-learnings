"use strict";
//type narrowing
Object.defineProperty(exports, "__esModule", { value: true });
function hello(num) {
    if (typeof num === "string") {
        return `hello ${num}`;
    }
    return num;
}
// we narrowed down the broader types to either string or number based on if condition
function greet(msg) {
    if (msg && typeof msg === "string") {
        return `${msg}`;
    }
    else if (msg && typeof msg === "boolean") {
        return "boolean msg";
    }
    return "no msg";
}
class kulhadchai {
    serve() {
        return "serving kulhad chai";
    }
}
class cutting {
    cuttingserve() {
        return "serving cutting chai";
    }
}
function servchai(chai) {
    if (chai instanceof kulhadchai) {
        return chai.serve();
    }
    else {
        return chai.cuttingserve();
    }
}
servchai(new kulhadchai());
// if this function return true then the obj is treated as chaiorder (type predicate)
function ischaiorder(obj) {
    return obj !== null &&
        typeof obj === "object" &&
        typeof obj.type === "number" &&
        typeof obj.sugar === "string";
}
function servechai(item) {
    //this if is a gaurd ,, safety that the item is surely an chaiorder object
    if (ischaiorder(item)) {
        console.log(item.sugar);
    }
}
servechai({
    type: "prince",
    sugar: 1
});
//item should be surely of chai type
function Chai(item) {
    switch (item.type) {
        case "masala":
            return "masala";
            break;
        case "super":
            return "super";
            break;
        case "simple":
            return "simple";
            break;
    }
}
Chai({
    type: "super",
    self: 22
});
//# sourceMappingURL=typeNarrowing.js.map