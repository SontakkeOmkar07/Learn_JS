const descriptor = Object.getOwnPropertyDescriptor(Math, "PI");
//Object.getOwnPropertyDescriptor() ka kaam hota hai object ki ek specific property ka “descriptor” nikalna — matlab us property ke hidden details jo normal console.log(obj.prop) se nahi dikhte.

console.log(descriptor);

console.log(Math.PI);
Math.PI=4
console.log(Math.PI);

// const coffee = {
//   name: "Caffechino",
//   price: "200",
//   isAvailable: true,

//   orderCoffee: function () {
//     console.log("Coffee is not ready!");
//   },
// };

// Object.defineProperty(coffee, "name", { writable: true, 
//     enumerable: true});//defineProperty-isse ham jo bhi property hai unko writable,enumerable bhi kar sakte hai -matlab hame agar name dikhana nahi to 
//     //enumerable ko hi false karo/true
// console.log(Object.getOwnPropertyDescriptor(coffee, "name")); //name cofee ki property hai .hame batana padta hai ki konsi property chahiye

// for (let [key, value] of Object.entries(coffee)) {
//   if (typeof value !== "function") {
//     console.log(`${key} : ${value}`);
//   }
// }
