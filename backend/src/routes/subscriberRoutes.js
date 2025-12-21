const express= require('express')
const router = express.Router()

// import controller 
const subscriberController = require('../controllers/subscriberController.js')

// ROUTES

// GET /ims/subscriber/:phoneNumber
router.get('/ims/subscriber/:phoneNumber', subscriberController.getSubscriber)

// PUT /ims/subscriber/:phoneNumber

router.put('/ims/subscriber/:phoneNumber', subscriberController.addOrUpdateSubscriber)

// DELETE /ims/subscriber/:phoneNumber
router.delete('/ims/subscriber/:phoneNumber', subscriberController.deleteSubscriber)


module.exports = router
