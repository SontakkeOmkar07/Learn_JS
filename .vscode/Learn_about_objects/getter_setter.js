// class Student {
//   constructor(marks, departement) {
//     this.marks = marks;
//     this.departement = departement;
//   }

//   get departement() {
//     return this._departement.toUpperCase(); 
//     // jab ham koi bhi variable se pahle( _ )ye private karta hai. to isse stack overflow nahi hota
//     //kyuki constructor bhi vahi kam kar raha hai aur class bhi so isse error a sakta hai
//   }
//   set departement(Number) {
//     this._departement = Number;
//   }

//   //get class ke bahar se value leta hai
//   get marks() {
//     return this._marks.toString();
//   }
//   //set - set karta hai
//   set marks(Number) {
//     this._marks = Number;
//   }
// }

// const omkar = new Student("90", "Cse");
// console.log(omkar.marks);
// console.log(omkar.departement);

//isko ham object or functions ke sath nhi kar sakte hai


class User{
  constructor(email,password){
    this.email=email
    this.password=password
  }

  get email(){
    return this._email.toUpperCase()
  }

  set email(message){

    this._email=message;


  }

  get password(){
    return this._password.toString()
  }
  set password(Number){
    this._password= Number;
  }


}

const userInfo=new User("omkar@gmail.com","123");
console.log(userInfo.email);
console.log(userInfo.password);
