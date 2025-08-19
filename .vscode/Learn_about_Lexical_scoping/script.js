//Lexical scoping :-
    /* function outer(){

        let username = "Omkar";
        console.log("Outer",secret);//isme error ayega kyu ki secret ye inner() ka hai to vo parent nahi le sakta

        function inner(){
            let secret = "my123"
            console.log("inner",username);//yyaha pe username ye parent yani outer() ka hai to vo inner() le sakta hai
        }
        function inner2(){
            console.log("inner2",username);
            console.log(secret);

        }
        inner();
        inner2()
        //above fun dono call honge kyu ki vo bade scope ke andar  hi hai
    }
    outer()//ye call nahi hoga kyu ki scope khatam ho chuka hai 
    console.log("Outer fun",username);*/

    //Closure :-

    /*function myFun(){
        let username="Omkar"

        function displayName(){
            console.log("Name :",username);
        }
        return displayName;//ye directly displayName() ke andar jo username print ho raha hai usko hi return karta aur sath me myFun() ka jo scope hai usko pura hi return karta hai
    }
     const outer = myFun(); 
     outer();
     */

     //practical ex-
/* 
      document.querySelector('#orange').onclick = function(){
        document.body.style.backgroundColor=`orange`
     }
     document.querySelector('#green').onclick = function(){
        document.body.style.backgroundColor=`green`
     } 
 */
     
     function clickHandler(color){

        return function(){
            document.body.style.backgroundColor = `${color}`
        }
     }

     document.getElementById('orange').onclick = clickHandler("orange");
     document.getElementById('green').onclick = clickHandler("green");
     document.getElementById('red').onclick = clickHandler("red");
     document.getElementById('blue').onclick = clickHandler("blue");