
// *************************event loop******************************  


// ✅ Perfect Interview Answer:

// The event loop in Node.js is a mechanism that allows Node.js to perform non-blocking I/O operations 

// by delegating asynchronous tasks to the system (via libuv) and processing their callbacks when the main thread is free.

// ✅ 2. How Event Loop Works (Step-by-step — Clean Version) 


// ----------------- Flow -----------------
// 1- Call Stack
// JavaScript code runs on the call stack (single thread) 

// 2- Async Tasks Delegation
// Operations like:
// File system (fs)
// Network requests
// Timers
// 👉 are handled by libuv / system APIs 

// 3- Callback Queue
// Once async task is done → callback is placed in a queue  

// Event Loop Check
// 4- Event loop checks:
// 👉 “Is call stack empty?” 

// 5- Execution
// If yes → moves callback from queue → call stack 

// 6- Repeat
// This process continues


// “Node.js event loop is responsible for handling asynchronous operations in a non-blocking way.
//  JavaScript runs on a single-threaded call stack, while async operations like file system or network requests are delegated to libuv.

// Once completed, their callbacks are placed in queues, and the event loop pushes them to the call stack when it becomes empty.

// Additionally, microtasks like promises are executed before macrotasks like setTimeout, ensuring higher priority execution.”  



// “In Node.js, the event loop also has multiple phases like timers, poll, and check, 
// which control how callbacks are executed.”  

// 5. Node.js Event Loop Phases (VERY IMPRESSIVE)

// 👉 Order:

// Timers → setTimeout, setInterval
// Pending Callbacks
// Idle, Prepare
// Poll (most important — I/O happens here)
// Check → setImmediate
// **Close Callbacks`