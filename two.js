const numbers = Array.from({ length: 15 }, (_, i) => i + 1);
numbers
  .filter(n => n % 2 !== 0) 
  .map(n => n ** 2)         
  .forEach(result => console.log(result)); 