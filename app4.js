// -------------------Best Loops for Arrays-----------------------------

// for → Best when you need index control or break early.

// for...of → Best for values without worrying about index.

// forEach() → Best for processing all items, cannot break early.

// map() → Best when creating a new transformed array.


let fruits = ["apple", "banana", "mango"];

// for loop
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}

// for...of
for (let fruit of fruits) {
  console.log(fruit);
}

// forEach
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});

// map
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log(upperFruits);    


// “map is used to transform each element and returns a new array of the same length, 
// filter is used to select elements based on a condition and may return a smaller array, and 
// reduce is used to aggregate values into a single result like sum, object, or grouping.”  

 // map() ----- modifying data 

 // filter() ---- apply condition 

 // reduce() ----  sum object grouping 

 const array = [1, 3, 5, 9] 

 const mappedArray = array.map(num => num+3) 
 console.log(mappedArray) // [4, 7, 9, 13]

 
const arr = [1, 2, 3, 4];

const filteredArr = arr.filter(num => num > 2);
console.log(filteredArr); // [3, 5, 9]  


const users1 = [
  { name: "A", age: 20 },
  { name: "B", age: 30 },
  { name: "C", age: 25 }
];  

//map → get names
users1.map(u => u.name);
// ["A", "B", "C"]  

//filter → age > 25
users.filter(u => u.age > 25);
// [{ name: "B", age: 30 }]

//🔹 reduce → total age
users1.reduce((acc, u) => acc + u.age, 0);
// 75

//------------------------- for objects --------------------------------------

let person = { name: "Alice", age: 25 };

// for...in
for (let key in person) {
  console.log(key, person[key]);
}

// Object.keys + forEach
Object.keys(person).forEach(key => {
  console.log(key, person[key]);
});

// Object.entries
Object.entries(person).forEach(([key, value]) => {
  console.log(key, value);
});  

//-----------------------------------for Array of objects--------------------------------------  

// 3. Arrays of Objects

// Best loops:

// forEach() → Simple iteration.

// for...of → Clean syntax for values.  

let users = [
  { name: "John", age: 30 },
  { name: "Emma", age: 25 }
];

// forEach
users.forEach(user => {
  console.log(user.name, user.age);
});

// for...of
for (let user of users) {
  console.log(user.name, user.age);
}

// 4. Nested Objects

// When you have objects inside objects:

// Use for...in recursively.

// Or Object.entries() with recursion.  

let data = {
  user: { name: "Alice", age: 25 },
  address: { city: "Delhi", pin: 110001 }
};

for (let key in data) {
  console.log("Section:", key);
  for (let innerKey in data[key]) {
    console.log(innerKey, data[key][innerKey]);
  }
}


