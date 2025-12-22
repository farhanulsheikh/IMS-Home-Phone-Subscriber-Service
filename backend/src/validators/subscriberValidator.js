

// Validate phoneNumber param (used by GET / DELETE / PUT)
function validatePhoneNumber(phoneNumber) {
  if (!phoneNumber) {
    throw new Error('phoneNumber is required');
  }

  // check phone number foramtting/type and length
  if (typeof phoneNumber !== 'string' || phoneNumber.length < 10) {
    throw new Error('phoneNumber must be a valid string');
  }
}






// PUT input validation
function validateSubscriberInput(phoneNumber, data) {

    // check if phone number was provided
  validatePhoneNumber(phoneNumber)

    // check if data is provided and if its type "object"
  if (!data || typeof data !== 'object') {
    throw new Error('Request body is required');
  }

    // check if body data is valid
  const { username, password, domain, status } = data;

  if (!username) {
    throw new Error('username is required');
  }

  if (!password) {
    throw new Error('password is required');
  }

  if (!domain) {
    throw new Error('domain is required');
  }

  if (!status) {
    throw new Error('status is required');
  }


    // check if entered status value is valid
  const allowedStatuses = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];

  if (!allowedStatuses.includes(status)) {
    throw new Error(`status must be one of: ${allowedStatuses.join(', ')}`);
  }
}

module.exports = {
    validatePhoneNumber,
    validateSubscriberInput
};
