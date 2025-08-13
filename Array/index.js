let arr = [1,4,51,6,7]

arr[0] = 79

console.log(arr)
console.log(arr.length)
console.log(typeof arr)

arr.pop()//delete element from the end
arr.shift()//remove element from front
arr.push(8)
arr.push("Janu")//add element to the end
arr.unshift("Jack")//add element to the start

delete arr[3]

// console.log(arr[0])
// console.log(arr[1])
// console.log(arr[2])
// console.log(arr[3])
// console.log(arr[4])

console.log(arr.toString())//convert array into string
console.log(arr.join(" - "))


let a1 = [1,2,3]
let a2 = [8,5,6]
let a3 = [7,9]
console.log(a2.sort())
console.log(a1.concat(a2,a3))
