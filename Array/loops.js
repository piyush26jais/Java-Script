let a = [2,4,56,7,8]

// for(let i = 0; i < a.length; i++) {
//     const element = a[i]
//     console.log(element)
// }

// a.forEach((value, i, arr) => {
//     console.log(value, i, arr)
// });


// let obj = {
//     a:1,
//     b:2,
//     c:3
// } 

// for (const key in obj) {
//     if(Object.hasOwnProperty.call(obj, key)) {
//         const element = obj[key];
//         console.log(key,element);
//     }
// }


for (const element of a) {
    console.log(element)
}