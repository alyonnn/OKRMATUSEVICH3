const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const group = numbers.reduce((acc, num) => {
  const remainder = num % 3;
  if (!acc[remainder]) {
    acc[remainder] = [];
  }
  acc[remainder].push(num);

  return acc;
}, {}); 
console.log(group);