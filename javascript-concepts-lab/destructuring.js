// destructuring.js
// Demonstrate object destructuring (including nested)

const person = { name: 'Alice', age: 30, city: 'New York' };

// Extracting using destructuring
const { name, age } = person;
console.log('Name:', name);
console.log('Age:', age);

// Nested destructuring
const person2 = { name: 'Alice', info: { age: 30, occupation: 'Engineer' } };
const { name: personName, info: { age: personAge, occupation } } = person2;
console.log('Nested Name:', personName);
console.log('Nested Age:', personAge);
console.log('Occupation:', occupation);

// Passing destructured object to function
function greetUser({ name, age }) {
  console.log(`Hello, ${name}! You're ${age} years old.`);
}
greetUser({ name: 'Bob', age: 25 });

// Default values
const { country = 'USA' } = person;
console.log('Country (default):', country);
