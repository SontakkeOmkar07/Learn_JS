//ES6


class Student {
    constructor(studentName,email,password){
        this.studentName=studentName
        this.email=email
        this.password=password
    }
    encryptPassword(){

        return `${this.password}abc`

    }
    changeStudentname(){
        return `${this.studentName.toUpperCase()}`
    }
}

const marks = new Student("Omkar","omkar@gmail.com","2468")

console.log(marks.encryptPassword());

console.log(marks.changeStudentname());


