//promise ke 2 hi state hote hain
//resolved or rejected
// promise ko resolve karne ke liye
//resolve-"Jab ek asynchronous kaam successfully complete ho jata hai, to usko resolve kaha jata hai."
const promise = new Promise(function (resolve, reject) {
  //agar hame async task karna hai
  //db ccalls,cryptography,network
  setTimeout(function () {
    console.log("task is complete");
    resolve(); //.then aur resolve ko connect karne ke liye bas resolve function call karo
  }, 1000);
});

promise.then(function () {
  // console.log("Promise consumed");
});

//ab upar diye gaya syntax ko short me niche diya hai aisa kar sakte hai

new Promise(function (resolve, reject) {
  setTimeout(function () {
    // console.log("Async task 2");
    resolve();
  }, 2000);
}).then(function () {
//   console.log("Async 2 resolved");
});

const promiseThree = new Promise(function (resolve, reject) {
  //resolve hamesha .then ke sath connect hota hai

  setTimeout(function () {
    resolve({ username: " Omkar", email: "omi@gmail.com" });
  }, 2000);
});

promiseThree.then(function(userInfo) {
    console.log(userInfo);
});

const promiseFour = new Promise(function(resolve,reject){
     setTimeout(function(){
        let error=true
        if(!error){
            resolve({username:"Sujal",pass:"abc"})
        }else{
            reject('ERROR: Somethig went wrong')
        }
    },2000)
})
//.then kyu karte hai-values ko lene ke liye jo promise kiya hua hai
//.catchkyu karte hai-exception ko lene ke liye
 promiseFour
 .then((user) =>{
    // console.log(user);
    return user.username

})
.then((username) =>{
    // console.log(username);

}).catch(function(error){
    // console.log(error);
}).finally(() =>{
    // console.log("The promise is either resolved or rejected");
})


const promiseFive = new Promise(function(resolve,reject){
    

    setTimeout(function(){
let error=false
        if(!error){
            resolve({username:"JavaScript",pass:"pqr"})
        }else{
            reject('ERROR: JS went wrong')
        }


    },3000)
})

//async - जब किसी function को async declare करते हैं, वो हमेशा एक Promise return करता है।

async function consumePromiseFive() {
//promise hamesha object hi rahya ha i
    const response = await promiseFive
    //await-ये केवल async function के अंदर use होता है।
    //ये promise के resolve होने का इंतजार करता है, और फिर उसका value return करता है — जैसे synchronous code की तरह।




    console.log(response);
    
}
consumePromiseFive()

// async function getAllUser() {
//    try{
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')

//   //  const data = response.json()
//   //  console.log(data)
//   // ;
//    console.log(response);

  

//    }catch(error){
//     console.log("E: ", error);

//    }
// }


// getAllUser()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) =>{
  return response.json()

})
.then((data) =>{
  console.log(data);

})
.catch((error) => console.log(error))