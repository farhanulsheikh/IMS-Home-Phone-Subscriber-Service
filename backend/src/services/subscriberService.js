const subscribers = new Map()

// Subscriber schema 
class Subscriber {
  constructor({ phoneNumber, username, password, domain, status, features }) {
    this.phoneNumber = phoneNumber;
    this.username = username;
    this.password = password;
    this.domain = domain;
    this.status = status;
    this.features = features;
  }
}

//Service functions

// GET subscriber by phoneNumber
function getSubscriber(phoneNumber){
    if(!subscribers.has(phoneNumber)){
        return null
    }
    return subscribers.get(phoneNumber)
}


// PUT add or update subscriber
function addOrUpdateSubscriber(phoneNumber,data){
    // simple data validation
    if (!data) {
    throw new Error('Subscriber data is required');
  }
    // update/add subscriber with new data
    const subscriber = new Subscriber({phoneNumber, ...data})
    subscribers.set(phoneNumber,subscriber)

    return subscriber
}


// DELETE subscriber
function deleteSubscriber(phoneNumber) {
  return subscribers.delete(phoneNumber); 
}

module.exports = {
    getSubscriber,
    addOrUpdateSubscriber,
    deleteSubscriber
}