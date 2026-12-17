// MIT TASKS
console.log("MIT topshiriqlar bo'limiga Xush Kelibsiz!\n");

// Task K

/*
Shunday function yozing, u string qabul qilsin
 va string ichidagi unli harflar sonini qaytarsin.

 MASALAN: countVowels("string") return 1;
*/

function countVowels(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    vowels.includes(str[i].toLowerCase()) ? count++ : undefined;
  }
  return count;
}

console.log(countVowels("string"));

//
//
//

// Task F

/*
Yagona string argumentga ega findDoublers nomli function tuzing
Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
true yokida false natija qaytarsin.

MASALAN: findDoublers("hello"); natija true qaytadi. 
Sababi ikki marotaba takrorlangan 'll' harfi mavjud!
*/

// function findDoublers(str) {
//   for (let i = 0; i < str.length; i++) {
//     if (str.includes(str[i], i + 1)) {
//       return true;
//     }
//   }
//   return false;
// }

// console.log(findDoublers("hello"));
// console.log(findDoublers("olma"));
// console.log(findDoublers("helo"));
// console.log(findDoublers("bruce"));
// console.log(findDoublers("983577"));

//
//
//

// Task E
/*
Shunday function tuzing, u bitta string argumentni qabul qilib 
osha stringni teskari qilib return qilsin.

MASALAN: getReverse("hello") return qilsin "olleh"
*/

// function getReverse(word) {
//   return console.log(word.split("").reverse().join(""));
// }

// getReverse("hello");
// getReverse("Rafael");
