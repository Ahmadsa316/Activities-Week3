// map.js
// Demonstrate map() and immutability

const numbers = [2, 4, 6, 8, 10];

// Using map to transform each number into its double
const doubledNumbers = numbers.map((num) => num * 2);

console.log('Original Numbers:', numbers);
console.log('Doubled Numbers:', doubledNumbers);

// Optional examples:
// Celsius to Kelvin
const temperaturesCelsius = [0, 15, 30, 45];
const temperaturesKelvin = temperaturesCelsius.map(c => c + 273.15);
console.log('Celsius Temperatures:', temperaturesCelsius);
console.log('Kelvin Temperatures:', temperaturesKelvin);

// Capitalize names
const names = ['alice', 'bob', 'carol'];
const capitalizedNames = names.map(name => name.charAt(0).toUpperCase() + name.slice(1));
console.log('Original Names:', names);
console.log('Capitalized Names:', capitalizedNames);
