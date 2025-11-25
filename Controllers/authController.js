const userModel = require('../Model/usermodels.js');

const submitForm = (req, res) => {
    // here,req.body stores the data typed in by the user
  const { email, password } = req.body;
  userModel.addUser(email, password);

  console.log('New user submitted: ', { email, password });
  res.json('Form submitted successfully' );
};

module.exports = { submitForm };
