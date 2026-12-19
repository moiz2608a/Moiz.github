                                                                                       // String
var moiz = "car"
// int
var number1 = 1
//boolean
var true1 = "true"

var grd = document.getElementById("grid-p")

grd.innerHTML = "Name:" + " " + number1 + " " + true1 + " " + moiz

// console.log("Name:" + " " = number1 + " " + true1 + " " + moiz)

var bookbtn = document.getElementById("booking")
var buybtn = document.getElementById("buynow-btn")
var carover = document.getElementById("carover")
var fi = document.getElementById("focusinput")

fi.onfocus = function(){
    fi.style.border="1px solid red"
}

bookbtn.onclick = function(){

    alert("thanks for booking")
    
}
buybtn.onclick = function(){
    confirm("ARE YOU SURE YOU WANT TO BUY THIS")

}

carover.onmouseover = function(){
    var price = prompt("ENTER YOUR NAME")
    console.log(price)
}

var valueone = 1;
var valuetwo = 2;

var valuethree = 6;


var result = document.getElementById("result-a")
var result = document.getElementById("result-b")
var result = document.getElementById("result-c")
var result = document.getElementById("result-d")

result.innerHTML = valueone+valuetwo

result.innerHTML = valueone - valuetwo

result.innerHTML = valueone * valuetwo

result.innerHTML - valueone / valuetwo


if(valueone == 1){
    console.log(true)
}else{
    console.log(false)
}


if(valueone == 1 && valuethree == 6){
    console.log(true)
}else{console.log(false)

}


if(valueone == 1 || valuethree == 7){
    console.log(true)
}else{
    console.log(false)
}



// var budget = prompt("enter your budget")
// var price = 20000

// var car = "Suzuki"
// var car2 = "Honda"


// if(budget > price){
//     crossOriginIsolated.log("Toyota,BMW,Suzuki,Honda")
//     if(car == "BMW"){
//         console.log("this car is good for me")
//     }
//     else{
//         console.log("thiscar is not good for me")
//     }
// }
// else if(budget == price){
//     console.log("this car is equal to my budget")
// }
 var day = "saturday"
 switch(day){
    case"monday":
    console.log("today is monday")
    break;

    case "tuesday":
    console.log("today is tuesday")
    break;

    case "wednesday":
    console.log("today is wednesday")
    break;
    
    case "thursday":
    console.log("today is thursday")
    break;

    default:
         console.log("invalid Day")
 }

 var f1 = document.getElementById("for-loop")
 var wl = document.getElementById("While-Loop")

 for(var i=0; i < 5; i++){
    if(i==2 || i==3){
        continue;
    }
    f1.innerHTML += i + "<br/>"
    // if(i==2){
    //    continue;
    // }
    console.log(i)
    
 }

 console.log("while loop")

 var j=0;

 while(j < 5){
    console.log(j)

    wl.innerHTML += j + "<br/>"
    j++
 }


 console.log("do while loop")


 var k = 0;

 do{
    console.log(k)
    k++
 }
 while(k < 5){
    console.log(k)
 }

 // single dimension array
 var car =["toyota", "BMW", "Audi", "honda"]

 var cars = [["toyota",20,"sedan"],["BMW" ,30,"Hatchback"],["Honda",40,"SUV"]

]
var cardata = document.getElementById("car-data-array")
var mcar = document.getElementById("car-two-array")


car.forEach(function(item){
    cardata.innerHTML += "<tr><td>"+item+"</td></tr>"
})

cars.forEach(function(item){
    mcar.innerHTML += "<tr><td>"+item[0]+"</td><td>"+item[1]+"</td><td>"+item[2]+"</td></tr>"
})

// console.log("functions")

// var npv = parseInt(prompt("Enter your number"))

// function add(npv){
//     console.log(npv);
// }

// add(npv+1)
// add(npv * 10)

// var v1 = parseInt(prompt("Enter your first number"))
// var v2 = parseInt(prompt("Enter your second number"))

// function add(result){
//     console.log("this is the final result" +" "+ result)
// }

// add ( result = v1 * v2)
// add  (result = v1 / v2)



var ob = document.getElementById("result-ob")

var num = prompt('do you want to buy a car:','');

function factorial(num){
    if(num == "yes")
     return "OK";
    else if(num == "no") 
    return"Not OK";
    else{
    return "look for a great car in our website"
} 
}
var result = factorial(num);

ob.innerHTML = result

var nums = 3

function add(nums){
    nums++
    console.log(nums)
}

add(nums)
add(nums / 2)

addEventListener("DOMContentLoaded", () =>   {
    console.log("Loaded")
})

//var bytn = document.getElementById("buynow-btn-two");


var tdr = document.getElementById|("tdr")

// async function fetchuser(){
//     try{
//         var response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
//         if(!response.ok){
// throw Error `HTTTPS STATES ${response.status}`
//         }
//     //     var data = await response.json();
    
//     // data.forEach(functions)}
//     catch{

//     }
// }





    var box = document.getElementById("box")
    var drop = document.getElementById("drop")

    box.ondragstart = function(){
        box.style.opacity = "0.5";

    }

    drop.ondragover = function(event){

        drop.appendChild(box);
        event.preventDefault();
    }

    drop.ondrop = function(){
        drop.appendChild(box)
        box.style.opacity = "1";
    }






