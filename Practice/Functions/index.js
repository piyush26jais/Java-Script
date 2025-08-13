function nice(name) {
    console.log("Hey " + name + " you are goodguy!")
    console.log("Hey " + name + " your home is good!")
    console.log("Hey " + name + " you are awesome!")
}

nice("Rohan")

function sum(a ,b, c=3) {//default value c
    // console.log(a + b)
    return a+b+c
}

result1 = sum(5,6)
result2 = sum(6.7,2)
result3 = sum(12,6,1)

console.log("The sum of these numbers: ",result1)
console.log("The sum of these numbers: ",result2)
console.log("The sum of these numbers: ",result3)

const func1 = (x)=> {
    console.log("Hey i am arrow function",x)
}

func1(34)
func1(65)
func1(45)

