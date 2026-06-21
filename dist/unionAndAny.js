"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//union
let variable = 1;
let apirequestStatus = "pending"; //string literals , only these values are allowed
//any
let values = [1, 2, 3, 4];
// let temp;    -->> any type .. its dangerous and bad practice
let temp;
for (let i of values) {
    if (i === 1) {
        temp = i;
    }
}
console.log(temp);
//# sourceMappingURL=unionAndAny.js.map