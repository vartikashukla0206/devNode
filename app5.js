//************************** */ callbacks  ************************************

// a callback is a function that is passed to another function as an argument.

function examGiven() {
  console.log("exam given");
}

function resultOut() {
  console.log("result out");
}

// resultOut()
// examGiven()

// here function called after another

// by using callback ---

function examGiven(cb) {
  console.log("exam given");
  cb();
}

// examGiven() → exam finished
// resultOut() → result comes after exam
// So we pass resultOut as callback to control execution order

examGiven(resultOut); // exam given result out

// using an arrow function without defining resultOut function

examGiven(() => {
  console.log("result out");
});

//A callback can be passed either as a named function or as an anonymous arrow function.

// -----------------setTimeOut-----------------------

//setTimeout is a built-in asynchronous function used to delay execution of code.

//setTimeout(callbackFunction, delayInMilliseconds)

setTimeout(() => {
  console.log("set time out is called");
}, 20000);

// setTimeout is an asynchronous Web API that schedules a callback function to execute
// after a specified delay.

function show() {
  console.log("inside the function");
}

setTimeout(function () {
  show();
}, 2000);

setTimeout(function show() {
  console.log("i am inside setTimeout");
});

setTimeout(show, 200);

// -------------use case of callback function-----------------

//1 - perform some asynchronous task

function showResult(data) {
  console.log("Result is:", data);
}

// Function simulating an async operation
function fetchDataFromServer(callback) {
  console.log("Fetching data from server...");

  setTimeout(() => {
    let result = { marks: 95, status: "Passed" };
    callback(result);
  }, 2000);
}
fetchDataFromServer(showResult);

console.log("Request sent... waiting for result...");

// without setTimeout

function showResult(data) {
  console.log("Result is:", data);
}

function getUserData(callback) {
  console.log("Fetching user data...");

  // Real async operation (fetch API)
  fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => response.json())
    .then((data) => callback(data))
    .catch((error) => console.error("Error:", error));
}

getUserData(showResult);

console.log("Request sent... waiting for result...");

// example of using pure callback to perform asynchronous taks using  xmlthttprequest

function getUserData(callback, errorCallback) {
  console.log("Fetching user data...");

  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/users/1");
  xhr.onload = function () {
    if (xhr.status === 200) {
      callback(JSON.parse(xhr.responseText));
    } else {
      errorCallback("Error: " + xhr.status);
    }
  };
  xhr.onerror = function () {
    errorCallback("Network error");
  };
  xhr.send();
}

getUserData(
  (data) => console.log("Result is:", data),
  (error) => console.error(error),
);

console.log("Request sent... waiting for result...");

//2 - to perform some action once some specific action is done

//------example  with synchronous task----------------
function showResult() {
  console.log("result is out");
}

function examGiven(cb) {
  console.log("exam given");
  cb();
}

examGiven(showResult);
//showResult()

//--------------callback hell--------------------------

const cart1 = ["shoes", "pant", "shirt"];

// createOrderApi
// proceedToPayment
// showOrderSummary
// updateWallet

api.createOrder(cart1, function () {
  api.proceedToPayment(function () {
    api.showOrderSummary(function () {
      api.updateWallet();
    });
  });
});

// it creates callback hell nested callbacks

// issue with callbacks

// 1. callback hell
// 2. inversion of control

// Synchronous callbacks are executed immediately during the function call and block further execution
// until they finish,whereas asynchronous callbacks are executed later after an operation
//  completes and do not block the main thread.

//inversion of control - passing the responsibilities

// -----------------------Promise---------------------

//** solves the problem of inversion of control
// better control structure and code flow

// promise is an api provided by the user to perform some asynchronous task

// creation phase

const p1 = new Promise(function (resolve, reject) {
  // async function

  // jb wo funct complete ya fail ho jaye

  // tb resolve ya reject function k use karke batate hai

  setTimeout(function () {
    resolve("Done");
  }, 3000);
});

// consumption phase

// jb hm promise create karte hain tb humko ek promise object milta hain

// is promise object k pass 2 cheeje hoti h

// 1. promise ki state jisko tm sirf console kr sakte ho 2. then, catch, finally methods milte jisko
// hm access kr sakte

// aur aysnc kaam fail ya success hone k bd, jo bhi kaam karna hai wo batate hai via callback

console.log(p1);
p1.then(function (data) {
  console.log("from then", data);
});

p1.catch(function (e) {
  console.log("failed");
});

p1.finally(function () {
  console.log("its successful");
});

// callback hell

function getData(callback) {
  setTimeout(() => {
    callback(null, "Data fetched");
  }, 1000);
}

getData((error, data) => {
  if (error) {
    console.log(error);
  } else {
    console.log(data);
  }
});

// using promise

// function getData1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("data fetched");
//     }, 1000);
//   });
// }

// getData.then((data) => {
//   console.log(data);
// });

// using async

// async function fetchData() {
//   const data = await getData();
//   console.log(data);
// }
// fetchData();

// const p = new Promise();
// console.log("p", p);

//promises have 3 states pending, reject, resolve

// use of promise other than making an api call

//1- Delay
// 2- Reading file
// 3- managing animation
//4- chaining async operation

//implementing promises

// how resolve and reject are getting injected

// how chaining for promise works

// how catch then and finally works

class MyPromise {
  constructor(callback) {
    callback(this.resolve, this.reject);
  }

  resolve() {}
  reject() {}
  //then catch finally
  then() {}
  catch() {}
  finally() {}
}

const promiseObj = new MyPromise(function (resolve, reject) {});

console.log(promiseObj);

promiseObj.then((data) => {
  console.log("data from resolve", data);
  console.log("I am inside then block");
});

// pet interview question

//Polyfill for promise.all
// ek array of promise leta hai

// sare promise resolve hone k bd, ek array me
//sb order kr deta h
//agar koi promise reject ho jata hai, to sara data discard ho jata h

// example

// const v1 = createAsyncTask("p1", 1000);
// const v2 = createAsyncTask("p2", 500);

// const v3 = createAsyncTask("p3", 2000);

// const v4 = createAsyncTask("p4", 70);

// function MyPromiseAll(arrayOfPromises) {
//   return new Promise(function (resolve, reject) {
//     const result = [];
//     let flag = 0;
//     for (let i = 0; i < arrayOfPromises; i++) {
//       const ar = arrayOfPromises[i];

//       pr.then((data) => {
//         flag++;
//         result[i] = data;

//         if (flag === arrayOfPromises.length) {
//           resolve(result);
//         }
//       }).catch((e) => {
//         reject(e);
//       });
//     }
//   })[
//     //async waterfall

//     (v1, v2, v3, v4)
//   ];

//   // i have to run this sequentially

//   async function serial(arrOfPromises) {
//     let result = "";
//     for (let pr of arrOfPromises) {
//       result = await pr(result);
//       console.log(data);
//     }
//   }
// }

// serial([p1, p2, p3, p4]);

// ----------------for async operation-------------------------------

// it is make our code look like a synchronous, it does not make code synchronous magically

// by the use of async we can change the method of consumption of promise

// 1- it makes the function using await keyword

// 2- it makes the function return a resolved promise every time.
// even if you dont return something

// 3- give signal to js engine to create a special function to manage this flow

//-------what does await keyword do

//1- wrap the awaited value in promise

// 2- attach handlers to give control back so that function can be resumed.

// 3- suspend the execution of functions, return the wrapped promise and executes the passed async code

// error handling

// we manage it by using try and catch block

// ***************************************promise*************************

const cart = ["jeans", "tops", "tshirts", "shoes"];

// callback do
// createOrder(cart, function () {
//   proceedToPayment(orderId);
// });

const promise = createOrder(cart);

// {data: orderId}

promise.then(function (orderId) {
  proceedToPayment(orderId);
});

// promise chainig

createOrder(cart)
  .then(function (orderId) {
    return proceedToPayment(orderId);
  })
  .then(function (paymentInfo) {
    return showOrderSummary(paymentInfo);
  })
  .then(function (paymentInfo) {
    return updateWallet(paymentInfo);
  });

// -----------------fetch() fuction--------------------------

// it is basically an api given by the browser to make an external call.
// fetch return us a promise

//fetch() sends a request to a server and returns a Promise that resolves with the response.
//fetch() → Promise → Response → .json() → Actual Data

const GITHUBAPI = "https://api.github.com/users";

const user = fetch(GITHUBAPI);
console.log(user);

// attach a callback function to this user object

user.then(function (data) {
  console.log(data);
});

fetch("https://api.github.com/users")
  .then((res) => res.json())
  .then((data) => console.log(data));

//You can also send data (POST request)

fetch("https://example.com/api", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ name: "Vartika" }),
});

//fetch is used to communicate with servers (get/send data) asynchronously using Promises

//------------------------fetch vs axios------------------------
//  1. What they are

// fetch → Built-in browser API (no install needed)
// Axios → External library (you install it)
// npm install axios

//---------syntax structure------------

fetch("https://api.github.com/users")
  .then((res) => res.json())
  .then((data) => console.log(data));

import axios from "axios";

axios.get("https://api.github.com/users").then((res) => console.log(res.data));

// 3. Automatic JSON handling

// fetch ❌ → you must write .json(), only fails on network error
// axios ✅ → automatically gives data, automatically throws error for bad status

// fetch is a built-in API with basic features, while axios is a powerful library that provides
// automatic JSON parsing, better error handling, and advanced features like interceptors.

//------------------.then()-------------------

//  .then() runs a function after a Promise is resolved (successful).

//.then() is used to execute a callback function when a Promise is successfully resolved.

fetch("https://api.github.com/users") // placing order
  .then((res) => res.json()) // opening the package
  .then((data) => console.log(data)); // enjoying the food 😄

//.then() = “jab result aaye tab kya karna hai” (what to do when result comes)

//What if food never arrives?

//-----------------------Use .catch()-----------------------------

fetch("order-food")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.log("Order failed 😢"));

//------------------promise chaining------------------------

//   Shortcut understanding

// .then() = creates a new Promise
// return value = passes to next .then()
// return promise = waits for it

// Promise chaining works because each .then() returns a new Promise,
// and the returned value becomes the input for the next .then()

promise
  .then(function (orderId) {
    console.log(orderId);
    //proceedToPayment(orderId);
  })
  .catch(function (err) {
    console.log(err.message);
  })
  .then(function (orderId) {
    return proceedToPayment(orderId);
  });

// promise is an object, represents the eventual
// completion/failure of an asynchronous operation.

// We create a Promise when we want to handle asynchronous operations in a function
// that doesn’t already return one.

// producer part of this code

// resolve and reject those are js  in-built  function

function createOrder(cart) {
  const pr = new Promise(function (resolve, reject) {
    // create order logic
    // validate order

    if (!validateCard(cart)) {
      const err = new Error("Cart is not valid");
      reject(err);
    }

    // logic for create order id

    const orderId = "12345";

    if (orderId) {
      setTimeout(function () {
        resolve(orderId);
      }, 5000);
      // resolve(orderId);
    }
  });

  return pr;
}

function validateCard(cart) {
  // return true
  return false;
}

function proceedToPayment(orderId) {
  return new Promise(function (resolve, reject) {
    resolve("Payment Successful");
  });
}

// another example of making a promise chain

// async task
createOrder;
proceedToPayment;
showOrderSummary;
updateWallet;

createOrder("cart")
  .then(function (orderId) {
    console.log("Order ID:", orderId);
    return proceedToPayment(orderId);
  })
  .catch(function (err) {
    console.error("Payment error:", err);
  })
  .then(function (success) {
    console.log(success);
    return showOrderSummary(success);
  })
  .catch(function (err) {
    // console.error("Summary error:", err);
  })
  .then(function (summary) {
    console.log(summary);
    return updateWallet(summary);
  })
  .catch(function (err) {
    console.error("Wallet error:", err.message);
  })
  .then(function (wallet) {
    console.log(wallet);
  })
  .catch(function (err) {
    console.error("Final error:", err);
  });

function createOrder() {
  const orderId = "009843";
  return new Promise(function (resolve, reject) {
    resolve(orderId); // ✅ only one argument
  });
}

function proceedToPayment(orderId) {
  return new Promise(function (resolve) {
    resolve(`Payment successfully done for order ${orderId}`);
  });
}

function showOrderSummary() {
  return new Promise(function (resolve, reject) {
    const err = new Error("Problem to show order summary");
    reject(err);
  });
}

function updateWallet() {
  return new Promise(function (resolve) {
    resolve("Wallet updated successfully!");
  });
}
//-------------------async---------------------------

// always returns a promise

// if it is return non promise value then it will automatically wrap inside the promise
// and returns a promise

const p = new Promise((resolve, reject) => {
  resolve("Promise resolved value!!");
});

// always returns a promise
async function getData() {
  // return "Hello";
}

const dataPromise = getData();

dataPromise.then((res) => console.log(res));

// async and await are used to handle promises

// await is a keyword that is only be used inside a async function

// using await
async function handlePromise() {
  const value = await p;
  console.log(value);
}

handlePromise();

const p0 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 5000);
});

const p01 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 10000);
});

function getData1() {
  p0.then((res) => console.log(res));
  // first namaste javascript will print here after 10 sec promise resolved.
  console.log("namaste javascript");
}

getData1();

// using await
async function getData1() {
  // js was waiting for promise to be resolved after 10 seconds namsate javacript and promise resolve print
  const val = await p0;
  console.log("namaste javascript");
  console.log(val);

  // after 10 seconds both will print serial wise
  const val1 = await p01;
  console.log("namaste javascript2");
  console.log(val1);
}

// real world example using fetch

const API_URL = "https//:bsdgshjsdh";

async function handlePromise() {
  const data = await fetch(API_URL);

  const jsonValue = await data.json();

  // fetch() =>  Response.json() => jsonValue again returns promise

  console.log(jsonValue);
}

handlePromise();

// error handling

async function handlePromise() {
  try {
    const data = await fetch(API_URL);

    const jsonValue = await data.json();
    console.log(jsonValue);
  } catch (err) {
    console.log(err);
  }
}

// interview questions   

// promise.all([array])

//1- **********promise.all([p1, p2, p3]) *************(FAST FAIL) 

// it will not wait for other promises

// it will wait for all of them to be finish

// if any of these promises will rejected promise will throw an error

// output throw error, it will not wait for other promises to be executed

// **************Promise.allSettled([p1, p2, p3])**********

// after the execution of all three promises it will show result like this

// [value1, err3, value3]  

// wait for all promises to settled whether its a success or failure

// **************Promise.race([p1, p2, p3])***************

// it will return result of first settled promise, irresepective of success and failure

// ************ Promise.any([p1, p2, p3])****************  (SEEKING FOR FIRST SUCCESS)

// if all of the promises get failed, it will show aggregate error (list of all error)  

// it will wait for first settled success or first resolved promise

// [err1, err2, err3]   if all fails will give aggreagate error.

// REAL EXAMPLE

const p9 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("P9 fail");
  }, 3000);
});

const p10 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("P10 fail");
  }, 2000);
});

const p11 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("P11 fail");
  }, 1000);
});

Promise.all([p9, p10, p11])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

Promise.allSettled([p9, p10, p11])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  }); // it gives result in the form of objects

Promise.race([p9, p10, p11])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

Promise.any([p9, p10, p11])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
    console.log(err.errors);
  });

// another example

fs.readFile("file.txt", (err, data) => {});

const fs = new Promise(function (resolve, reject) {
  comsole.log(2);
});

fs.then(() => {});
