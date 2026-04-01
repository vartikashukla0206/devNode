// destructuring, Rest and Spread operator

//1- destructuring    -> Extract specific information

const arr = [1, 2, 3, 5, 6];

//console.log(arr)

const [first, second] = arr;

console.log([first, second]);

// for object

const obj = {
  lang: "js",
  lib: "react",
};

const { lang } = obj;

console.log(lang);

//2- Spread Operator

// extract all the information into any other container

const obj1 = { lang: "Js", lib: "Angular" };

const newObj = { ...obj1 };

console.log(newObj);

const Arr = [1, 2, 3, 4];

const newArray = [...Arr, 23, 7];
console.log(Arr);

const str = "shdcsc";

const NewString = [...str];
console.log(NewString);

const arr2 = [3, 5, 5, 7];

const obj3 = { ...arr2 };
console.log(obj3);

// rest operator

// collect all or remaining information

const arr4 = [4, 65, 6, 7];

const [one, ...rest] = arr4;
console.log(one, rest);  

// good habits 

const Obj  = undefined  

//1- always use default value while destructuring

const {Obj1 = 'N/A'} = Obj || {} 

console.log(Obj1)  

//2- destructure at the top of the function  

function show(data) {  

    const  {name, age, salary} = data

    // console.log(data.name)
    //  console.log(data.age)
    //   console.log(data.salary)
}  

// shallow or deep copy 


// example with shallow copy   

// A shallow copy creates a new object/array but copies only the first level, 
// while nested objects are still copied by reference.  

// const obj1 = {
//   name: "Vartika",
//   address: {
//     city: "Delhi"
//   }
// };

// const obj2 = { ...obj1 }; // shallow copy

// obj2.address.city = "Mumbai";

// console.log(obj1.address.city); // ❗ Mumbai (changed) 

// 🔥 Why?
// Top-level → copied ✅
// Nested object → same reference ❌

const a2 = { lh: 'hgsd', sc: 'sh' };

const b2 = { ...a2 };

a2.sc = 'changed';

console.log(b2.sc); 

// shallow copy issue 

const a = { lh: 'hgsd', sc: { inner: 'sh' } };

const b = { ...a };  // shallow copy

a.sc.inner = 'changed';

console.log(b.sc.inner); // "changed" (because inner object was copied by reference) 

// deep copy    

// A deep copy creates a completely new object, including all nested levels, 
// so changes do NOT affect the original.

const a1 = { lh: 'hgsd', sc: { inner: 'sh' } };

const b1 = structuredClone(a1); // deep copy (modern JS)

a1.sc.inner = 'changed';

console.log(b1.sc.inner); // "sh"  (independent copy)


