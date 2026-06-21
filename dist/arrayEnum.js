"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let chaiarray = ["masala", "simple"];
let arr = [{ name: "prince", price: 2 }, { name: "ok", price: 5 }];
let brr = [{ name: "prince", price: 2 }, { name: "ok", price: 5 }];
let crr = [1, 2, 3, 4, 5];
//Readonly arrays
let temparr = ["my", "name", "is", "prince"];
//now it cant me modified,, no push pop
//tuples ->fixed format arrays, we know exactly how many elements will be there
//and we also define type of each element in the array
let temptuple = ["prince", 1, 4];
let tuple2 = ["prince", 1];
//named tuple
let tuple3 = ["prince", 7];
let t = ["prince", 1];
t.push("ok"); //tuples are arrays only so we can push values
//ENUM
var cupsize;
(function (cupsize) {
    cupsize["SMALL"] = "small";
    cupsize["MEDIUM"] = "medium";
    cupsize["LARGE"] = "large";
})(cupsize || (cupsize = {}));
let size = cupsize.LARGE;
function chai(item) {
}
chai(cupsize.LARGE);
//haterogenous enum
var randomEnum;
(function (randomEnum) {
    randomEnum[randomEnum["ID"] = 1] = "ID";
    randomEnum["NAME"] = "prince";
})(randomEnum || (randomEnum = {}));
var a;
(function (a) {
    a[a["sugar"] = 1] = "sugar";
})(a || (a = {}));
//# sourceMappingURL=arrayEnum.js.map