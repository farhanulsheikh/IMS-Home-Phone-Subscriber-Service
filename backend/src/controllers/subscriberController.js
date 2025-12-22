//import service layer
const subscriberService = require('../services/subscriberService.js')

// import validators
const { validatePhoneNumber,validateSubscriberInput } = require('../validators/subscriberValidator');



// Retrieve a subscriber by phone number
function getSubscriber(req,res){
    const {phoneNumber}= req.params
    try{

        //validate phone number, can throw error
        validatePhoneNumber(phoneNumber)

        //retrieve subscriber through service layer
        const subscriber = subscriberService.getSubscriber(phoneNumber);

        
        if (!subscriber) {
        return res.status(404).json({ message: 'Subscriber not found' });
        }

        res.status(200).json(subscriber);
    }catch(error){
        return res.status(400).json({ message: error.message });
    }
    

}   


//Add or update a subscriber
function addOrUpdateSubscriber(req,res){
    // Extract phoneNumber from URL
    const {phoneNumber} =req.params
    // Request body contains the rest of the subscriber data
    const data = req.body;

    // Delegate validation and update logic to service layer
    try{
        //pass data through validator
        validateSubscriberInput(phoneNumber,data);
        const subscriber = subscriberService.addOrUpdateSubscriber(phoneNumber, data);
        return res.status(200).json(subscriber);
    }catch(error){
        return res.status(400).json({
            message:error.message
        })
    } 
}

// Remove a subscriber
function deleteSubscriber (req,res){
    const {phoneNumber} = req.params


    try{
        //validate phone number, can throw error
        validatePhoneNumber(phoneNumber)

        //delete subscriber through service layet
        const deleted = subscriberService.deleteSubscriber(phoneNumber)

        if(!deleted){
            return res.status(404).json({
                message:'subscriber not found'
            })
        } 
        return res.status(204).send()

    }catch(error){
        return res.status(400).json({ message: error.message })
    }
    
}


module.exports= {
    getSubscriber,
    addOrUpdateSubscriber,
    deleteSubscriber
}