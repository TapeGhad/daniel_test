// 1. Provide the sum of the following variables

var num10 = 10;
var string8 = '8';
var one = 1;
const result = num10 + parseInt(string8) + one;
console.log('result', result)
// 2. Write a loop that will log only numbers divisible by 3 between 20 - 100
for (let i = 20; i < 100; i+=1) {
  if (i%3 === 0) {
    console.log(i);
  }
}

// 3. Find the class average given the following test scores

var scores = [88, 84, 100, 92, 70, 76, 76, 84, 86, 98];
const total = scores.reduce(((item, acc) => acc+=item), 0);
const medium = total/scores.length;
console.log('medium', medium)
