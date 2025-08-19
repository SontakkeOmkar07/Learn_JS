
function multiplyBy5(num){
    return num*5
}

multiplyBy5.power = 2

// console.log(multiplyBy5(5));
// console.log(multiplyBy5.power);
// console.log(multiplyBy5.prototype);//js me har ak chij object hota hai

function createUser(username,score){

    this.username = username
    this.score = score
}
createUser.prototype.increment = function(){
    this.score++
    console.log(`Score is ${this.score}`);
}
createUser.prototype.printMe = function(){
    console.log(`Score is ${this.username}`);//this ka matlab jis-jisne bhi bulaya hai vo
}

const chai = new createUser("chai",25)
const tea = new createUser("tea",200)
//js me new keyword lagane ke bad uske ke andar new object tayar hote hai

chai.printMe()
tea.printMe()
chai.increment()
tea.increment()