// 2-masala
// function evenAdd(arr) {
//   let firstEven = arr.find(x => x % 2 === 0)
//   return arr.map(x => x % 2 === 0 ? x + firstEven : x)
// }

// console.log(evenAdd([1,4,5,2,33,1,8,22]));


// 3-masala
// function oddAdd(arr) {
//   let lastOdd = [...arr].reverse().find(x => x % 2 !== 0)
//   return arr.map(x => x % 2 !== 0 ? x + lastOdd : x)
// }

// console.log(oddAdd([2,55,2,21,44,31]));


// 4-masala
// function swapMinMax(arr) {
//   let min = Math.min(...arr)
//   let max = Math.max(...arr)
//   let minI = arr.indexOf(min)
//   let maxI = arr.indexOf(max)

//   [arr[minI], arr[maxI]] = [arr[maxI], arr[minI]]
//   return arr
// }

// console.log(swapMinMax([23,43,12,56,64]));


// 5-masala
// function zeroBetween(arr) {
//   let minI = arr.indexOf(Math.min(...arr))
//   let maxI = arr.indexOf(Math.max(...arr))

//   let start = Math.min(minI, maxI)
//   let end = Math.max(minI, maxI)

//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0
//   }
//   return arr
// }

// console.log(zeroBetween([2,54,4,11,1,34,11]));


// 6-masala
// function reverseBetween(arr) {
//   let minI = arr.indexOf(Math.min(...arr))
//   let maxI = arr.indexOf(Math.max(...arr))

//   let start = Math.min(minI, maxI)
//   let end = Math.max(minI, maxI)

//   let mid = arr.slice(start + 1, end).reverse()
//   return [...arr.slice(0, start + 1), ...mid, ...arr.slice(end)]
// }

// console.log(reverseBetween([2,54,4,11,1,34,11]));


// 7-masala
// function removeNumber(arr, k) {
//   arr.splice(k, 1)
//   return arr
// }

// console.log(removeNumber([54,23,65,12], 1));


// 8-masala
// function removeDuplicate(arr) {
//   return arr.filter((x, i) => x !== arr[i - 1])
// }

// console.log(removeDuplicate([12,43,23,54,12]));
// console.log(removeDuplicate([12,43,43,23,23,54,12,23]));


// 9-masala
// function threeElements(arr) {
//   let count = {}
//   arr.forEach(x => count[x] = (count[x] || 0) + 1)
//   return arr.filter(x => count[x] >= 3)
//             .filter((x,i,a)=>a.indexOf(x)===i)
// }

// console.log(threeElements([12,12,44,54,44,44,2,22,2,2]));


// 10-masala
// function sumEvenIndexes(arr) {
//   return arr.reduce((sum, _, i) => i % 2 === 0 ? sum + i : sum, 0)
// }

// console.log(sumEvenIndexes([10,20,30,40,50]));


// 12-masala
// const arr1 = [1, null, 4, false, 33, 44, 2, true]

// const sorted = arr1.filter(x => typeof x === "number").sort((a,b)=>a-b)
// const otherArr = arr1.filter(x => typeof x !== "number")

// console.log(sorted);
// console.log(otherArr);


// 14-masala
// const types = [1, null, 4, false, 33, 44].map(x => typeof x)
// console.log(types);


// 1, 11, 13-masalalar 