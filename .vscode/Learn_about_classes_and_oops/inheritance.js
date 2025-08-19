const readline = require("readline-sync");

class User {
  constructor(username) {
    this.username = username;
  }

  logMe() {
    console.log(`${this.username} you are login successfully`);
  }
}
class Teacher extends User {
  constructor(username, email, pass, course) {
    super(username); //yaha pe super lagane se vo parent class me jo bhi data hai usko child me leke ata hai

    this.email = email;
    this.pass = pass;
    this.course = course;
  }

  addCourse() {

    let choice= readline.question("Choose your course :");

    if(choice== "Java"){

        this.course="Advanced Java"


        
    }
    else if(choice== "Python"){
         this.course= "Machine Learning"
        
    }else {
      console.log("Invalid choice!");
      return;
    }
    
    console.log(`Your course: ${this.course}`);
  }
}

// const parent = new User("Aditya",)
const child = new Teacher("Omkar","omkar@gmail.com","2468","Advanced Java")


// parent.logMe()
child.logMe()
child.addCourse()

// console.log(logMe === Teacher);