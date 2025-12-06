// 1.
let numArray = [-1, -2, -3, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 50, 100, 150];

// let newArray = numArray.forEach((el) => {
//     console.log(el * el) }

// )

// console.log(newArray)

// 2.

let wordArray = ['ვაშლი', 'ატამი', 'მსხალი', 'ვაშლატამა', 'ქლიავი']

// wordArray.forEach((el) => console.log(el))

// 3.
// let sum = 0
// numArray.forEach((el) => {
// return sum += el
// })

// console.log(sum)

// 4.

// let studentsArray = ['გიორგი', 'გელა', 'ბელა', 'მარი']

// studentsArray.forEach((el, index) => {
//     console.log(`${el} არის ${index + 1} ადგილზე`)
// })

// 5.

// let numArray = [11, 15, 22, 34, 40, 45, 100, 120];

// numArray.forEach((el) => {
//     if( el % 2 === 0) {
//         console.log(el)
//     }
// })

// 6.

// let newArray = numArray.map((el) => {
//     return el * el
// })
// console.log(newArray)

// 7.

// let words = [
//   "Apple",
//   "mountain",
//   "River",
//   "sunshine",
//   "Computer",
//   "music",
//   "Forest",
//   "ocean",
//   "Friend",
//   "Travel",
// ];

// let newArray = words.map((el) => {
//     return el.toLowerCase()
// })
// console.log(newArray)

// 8.

// let newArray = numArray.map((el) => {
//     return el + 10
// })

// console.log(newArray)

// 9.

// let studentsArray = [
//   {
//     name: "Gialo",
//     score: 22,
//   },
//   {
//     name: "ano",
//     score: 30,
//   },
//   {
//     name: "bano",
//     score: 11,
//   },
//   {
//     name: "jano",
//     score: 12,
//   },
// ];


// let newStudentsArray = studentsArray.map((el) => {
//     return el.name
// })

// console.log(newStudentsArray)

// 10.

// let newArray = numArray.map((el) => {
//     if(el % 2 == 0) {
//         return el * 2
//     }
//     else {
//         return el
//     }
// })

// console.log(newArray)

// 11.

// let filteredArray = numArray.filter((el) => {
//     if(el % 2 === 0) {
//         return el
//     }
// })

// console.log(filteredArray)

// 12.

// let filteredArray = wordArray.filter((el) => {
//     if(el.length > 5) {
//         console.log(el)
//     }
// })

// console.log(filteredArray)

// 13.

// let filteredArray = numArray.filter((el) => {
//     if(el > 0) {
//         return el
//     }
// })

// console.log(filteredArray)

// 14.

let productsArray = [
  {
    name: "iphone",
    price: 1500,
  },
  {
    name: "laptop",
    price: 1200,
  },
  {
    name: "cheap phone",
    price: 50,
  },
  {
    name: "puri",
    price: 0.8,
  },
];

// let filteredArray = productsArray.map((el) => {
//     if(el.price > 100) {
//         console.log(`${el.name} - ის ფასი მეტია 100-ზე`)
//     }
// })

// 15.

// let filteredArray = numArray.filter((el) => {
//     if(el > 50) {
//         return el
//     }
// })
// console.log(filteredArray)

// 16.
// let num = 1; 
// while (num < 10) {
//    console.log(num)
//     num++
// }

// 17. 
// let sum = 0
// let i = 0
// while(i < numArray.length){
//    sum += numArray[i]
//     i++
// }
// console.log(sum)

// 18. 

// let number = 1

// while(number <= 20 ) {
//     number += 2
    
// }

// console.log(number)

// 19. 

// let i = 20

// while (i >= 10){
//     console.log(i)
//     i--
// }

// 20.

// let i = 0
// while(i < productsArray.length){
//     console.log(productsArray[i])
//     i++
// }