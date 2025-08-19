// there are two types of scopes in JavaScript: global and block scope.
// global scope: variables declared outside of any function or block
  //{} -yahi scope hai aur  sabke liye available hai


  //ex-1
// var c =200;// c -ye jo variable hai vo pahile se hi {} ke andar declare kiya hua hai
//isiliye usko same name ke sath {} ke bahar likhne par value change nahi ho jayegi . lekin ye sirf var ke sath hoga let ke sath nahi
let a = 100; // a is declared in the global scope .
//jab ham if ke bahr a jate hai tab a ki value 100 hi rahegi
// if (true) {//block scope
//     let a = 10; // a is declared in the global scope
//     const b = 20; // b is also declared in the global scope
//     var c = 30;
//      // c is declared in the global scope
//      console.log(first = a); // Output: 10
//   }
//     console.log(a); // Output: 10   
//     //jab ham {} ke andar koi variable declare karte hai to wo variable sirf usi scope me available hota hai jaha usko declare kiya hai.
//     // console.log(b); // Output: 20


    //ex-1
    //addone(10)//yaha pe chal jayega kyu ki hamne function ko pahle hi declare kar diya hai
    // function addone(num){
    //   return num + 1;

    // }
    // console.log(addone(10)); // Output: 11 aya ok

    // //ex-2

    // console.log(addtwo(10));//ye hame error dega kyu ki ham pahle usko execute kar rahe hai 
    //kyu ki jo hamne fun banaya hai usko hamne variable ke sath assign kiya hai
// isiliye hame usko pahle declare karna padega ya phir usko function expression ke sath likhna padega


    const addtwo = function(num){
      return num + 2;
    }
    console.log(addtwo);