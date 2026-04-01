// we create a server that able to listen incoming requests from outside the world.  

// its like a node js framework it helps to create a server - fast, unopinioted, minimalist  

// ## to install npm-i-express  

// ## to run node js - node src/file    

// ## Express is a minimal Node.js framework used to build web servers and APIs efficiently.

//node_modules is a folder where all the installed packages, along with their dependencies, 
// are stored when we run commands like npm install. 

// node_modules is the directory that contains all the installed packages and their 
// dependencies required for a Node.js project.  


// for require 

//const express = require('express') here we're refrencing express folder here.  

// const express = require('express')

// const app = express()  // create our new web server ---   It creates an instance of an Express application.   

 app.use("/", (req, res) => { 
    res.send('hello from the server')
    })


 app.listen(3000, () => { 
    console.log('server is runnig on the port 3000')
    })


//nodemon is a development tool that automatically restarts the Node.js server whenever file changes are detected.