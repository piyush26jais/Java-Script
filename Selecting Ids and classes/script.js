console.log("Hello janu")

// let boxes = document.getElementsByClassName("box")//class

// console.log(boxes)

// boxes[3].style.backgroundColor = "green"

// document.getElementById("red").style.backgroundColor = "red"//id

// document.querySelector(".box").style.backgroundColor = "beige"//only first box 


console.log(document.querySelectorAll(".box")) //gives all the boxes in array form we have to iterate through for loop
 
document.querySelectorAll(".box").forEach(e=> {
    e.style.backgroundColor = "green"
})

console.log(document.getElementsByTagName("div"))