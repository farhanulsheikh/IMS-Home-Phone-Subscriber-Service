const express = require('express')
const app = express()


//import Routes
const subscriberRoutes = require('./routes/subscriberRoutes.js')



//Middleware

// makes the request from client a javascript object / easier access to body of request
app.use(express.json());

// Passes request onto routes middleware for matching
app.use(subscriberRoutes)

module.exports=app


