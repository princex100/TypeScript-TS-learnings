"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
//type assertion ,, forcing variable to behave like some data type
let numeric = response.length;
let bookstring = '{"name":"book"}';
//forcefully saying that this parsed data matches the book type
let bookobj = JSON.parse(bookstring);
console.log(bookobj.name); //now name is accessible
let inputelem = document.getElementById("input");
let variable = "10";
variable = 10;
variable = {};
variable.length;
//unknown can accept any value,,it doesnt know the type yet,,  but it gives error when we try to access ,call methods or properties not according to type 
let a = 10;
a = "10";
if (typeof a === "string") {
    console.log(a.length);
}
try {
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
const data = "value";
function RedirectbasedOnRole(role) {
    if (role === "admin") {
        console.log("redirecting to admin dashboard");
        return;
    }
    else if (role === "user") {
        console.log("redirecting to user dashboard");
        return;
    }
    const x = role; //never type
}
function makechai(order) {
    console.log(order);
}
function servechai(order) {
    console.log(order);
}
//here type and interface both will work as its of object type
class masalachai {
    water = 100;
    milk = 50;
}
class chai {
    size = "small";
}
//& is used to combine 2 different types 
let c = {
    size: 1,
    name: "prince"
};
let person = {
    name: "prince"
};
//# sourceMappingURL=moreTypes.js.map