const array: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const myArray2 = [...array];
myArray2.push(11);

console.log({array, myArray2});