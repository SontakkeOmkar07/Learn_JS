//call & this:-

function SetUsername(username){
    this.username=username
    console.log("called");
}

function createUser(username,email,password){

    SetUsername.call(this,username)//reference hold karne ke liye call() ka use kiya.agar hamne call()
    //ka use nahi kiya to vo automatically call nahi hoga usko .call likhke call karna padta hai
//function ke andar this kyu likha - usko batana hai ki ye this lo me nahi dunga
//isse context pass ho jata hai
// this.username=username-agar hame ye nahi likhna hai to uske function ke andar hi this likho
//Jab aap SetUsername.call(this, username) likhte ho createUser ke andar, to aap current object ka reference (this) SetUsername ko pass kar rahe ho.
    this.email = email
    this.password= password
}
//Iska matlab hai ki SetUsername ke andar ka this wahi object hoga jo createUser ke andar ban raha hai (yani coffeeInfo).
//SetUsername.call(this, username) → yaha this pass kiya jaata hai taaki SetUsername ke andar ka this.username = username usi new object me property add kare.
const coffeeInfo = new createUser("coffee","coffee@gmail.com","123")

console.log(coffeeInfo);