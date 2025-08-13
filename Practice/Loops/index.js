console.log("Hey i am tutorial on Loops")

// let a = 1; 
// for (let i = 0; i < 100; i++) {
//     console.log(a + i)
// }

let obj = {
    name: "janu",
    role : "coder",
    company : "Berojgar"
}

for (const key in obj) {//forin
        const element = obj[key];
        console.log(key)
        console.log(element)
}

for (const v of "Piyush") {//forof
    console.log(v)
}

let i = 0;
while(i < 6) {
    console.log(i)
    i++;
}