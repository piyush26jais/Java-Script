let random = Math.random()

let a = prompt("Enter first number ")
let c = prompt("Enter operation")
let b = prompt("Enter second number ")

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "**"
}

if(random > 0.1) {
    //Perfect correct calculation

    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}

else {
    //perform wrongcalculation
    c = obj[c]
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)

}