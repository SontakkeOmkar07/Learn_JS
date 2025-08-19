//In this learn object destructure and JSON


const studentDetails={
    name: "Omkar",
    age: 20,
    isStudent: true,
    subjects: ["Math", "Science", "English"],
    address: {
        city: "Ichalkaranji",
        state: "Maharashtra",
        country: "India"
    }
}

const {age:Age} = studentDetails; // destructuring the object
console.log(Age); // Output: 20 
//yaha [e hamne age jo key hai usko hamne {} ke andar likha aur usko ham directly print bhi kar sakte hai aur usko dusre variable me bhi dal sakte hai ]
//isko kahte hai destructuring of object


//JSON kya hai - {} -json 1 object hi hai lekin isme hame key aur value ko string me likhna padta hai
//JSON ka full form hai JavaScript Object Notation
// json ham array aur object dono ke liye use karte hai
// jaise - [{},{},{}]- ye array hai aur isme object hai
// aur agar hame sirf object banana hai to {} use karte hai

const {address:add}=studentDetails;
console.log(add);
// {
//     name= "Omkar",
//     age= 20,
//     isStudent= true,
//     subjects= ["Math", "Science", "English"],
//     address= {
//         "city": "Ichalkaranji",
//         "state": "Maharashtra",
//         "country": "India"
//     }        
// }