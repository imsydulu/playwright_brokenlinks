



// const fruits: string[] = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// const fruitCount = fruits.reduce((acc: Record<string, number>, fruit: string) => {
//     acc[fruit] = (acc[fruit] || 0) + 1;
//     return acc;
// }, {});

// console.log(fruitCount);
const students = [
  { name: 'Alice', score: 90 },
  { name: 'Bob', score: 85 },
  { name: 'Charlie', score: 95 }
];

const scoreLookup = students.reduce((acc:Record<string,number>, student) => {
  acc[student.name] = student.score; // Add student to the object
  return acc;
}, {});

console.log(scoreLookup); 

