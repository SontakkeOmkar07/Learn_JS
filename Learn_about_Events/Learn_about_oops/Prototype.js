let myName = "Omkar      "

// console.log(myName..trueLength());

let myHeroes = ["Spiderman","Thor"]

let heroPower = {
    thor : "Hammer",
    Spiderman : "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.Spiderman}`);
    }
}

Object.prototype.omkar = function(){
    console.log(`Omkar is present in all object`);
}

Array.prototype.heyOmkar = function(){
    console.log(`Helllo Omkar`);
}

// heroPower.omkar()

// myHeroes.omkar()
// myHeroes.heyOmkar()
// myHeroes.heroPower()

//Inheritance

const user = {
    name : 'coffee',
    email: 'coffee@gmail.com'
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment : 'JS assignment',
    fulltime: true,
    __proto__: TeachingSupport //__proto__ - ye inherit karne ke liye use kiya jata hai

    //ab iske andar TeachingSupport parent hai 
    //aur agar hame koi object ki properties dusre object me inherit karni hai 
    //to bas  (__proto__ )ye likkho
}
TASupport.isAvailable
Teacher.__proto__ = user

//modernn syntax

Object.setPrototypeOf(TeachingSupport,Teacher)// TeachingSupport को Teacher से inherit मिल रही है।
//यह एक JavaScript का built-in function है जो किसी object का prototype (यानि उसका parent/inheritance chain) सेट करता है।
let anotherUsername = "Hello omkar               "

String.prototype.trueLength = function(){


    console.log(`${this}`);
    console.log(`True length is : ${this.trim().length}`);

}
anotherUsername.trueLength()

"omkar".trueLength()
"iceCoffee".trueLength()
//omkar amd iceCoffee ye dono alag alag string hai kyu hamne String.prototype mention kiya hai


