"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let tea = {
    type: "ok",
    flavour: "mint",
    milk: 10
};
let obj;
obj = {
    name: "prince",
    type: "ok",
    num: 34
};
let smallcup = { size: "200ml" };
let bigcup = { size: "500ml", material: "ok" };
//here ts check that does bigcup has bare minimum properties of cup ,if yes then copy it,
smallcup = bigcup;
//partial se kuch ya empty parameters bhi de sakte ho
// if kuch paas karne ho to partial use karo par hone inhi types ke chahiye
function chai(item) {
}
chai({});
//if sare properties chahiye to required use karo
function chai2(item) {
}
chai2({ name: "prince", milk: 200 });
//# sourceMappingURL=objectTS.js.map