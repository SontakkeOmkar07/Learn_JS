const user = {
  username: "Omkar",
  loginCount: 10,
  signedIn: true,

  getUserDetails: function () {
    // console.log(`Username: ${this.username}`);
    //agar hame koi bhi value bahar se leni hai to this keyword use karo.jaise yaha username chahiye aur vo hamare function ke bahar hai to usko lene ke liye this use karo uske sath to uski value mil jayegi
    // console.log(this);
  },
};
//  console.log(user.username);
//  console.log(user.getUserDetails());
//  console.log(this);

function User(username, loginCount, isLoggedIn) {
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn;
  //upar this keyword use kiya hai kyu - ham username liya aur agar usko koi variable dalna hai aur vo variable return 
  //karna hai to jaise (user=username). agar aise bahut sare varibles ko dalna hoga to un variables return bhi karna padega
  //isiliye hamne uske sath jitne bhi variables honge this lagaya aur directly return this kiya 
  //ab vo sare variables ko return karega

  return this;
}

const user1 = new User("Omkar", 8, true);
const user2 = new User("Aditya", 12, false);

// console.log(user1);
// console.log(user2);

// const promiseOne = new Promise()
// const date = new Date()


function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
}
const auto = new Car("Honda", "Accord", 1998);

console.log(auto instanceof Car);
// Expected output: true
//➡️ auto object Car constructor se bana hai → true



console.log(auto instanceof Object);
// Expected output: true
//ye check karta hai ki auto object ultimately Object se bana hai ya nahi.



