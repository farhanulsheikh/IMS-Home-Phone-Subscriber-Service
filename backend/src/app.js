const express = require('express')
const app = express()


//import Routes
const subscriberRoutes = require('./routes/subscriberRoutes.js')



//Middleware

// makes the request from client a javascript object / easier access to body of request
app.use(express.json());


// service discovery endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'IMS Home Phone Subscriber Service',
    version: '1.0.0',
    baseUrl: 'http://localhost:3000',
    endpoints: {
      getSubscriber: 'GET /ims/subscriber/:phoneNumber',
      addOrUpdateSubscriber: 'PUT /ims/subscriber/:phoneNumber',
      deleteSubscriber: 'DELETE /ims/subscriber/:phoneNumber'
    }
  });
});



// Passes request onto routes middleware for matching
app.use(subscriberRoutes)

module.exports=app


