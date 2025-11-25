const users = [];

function addUser(email, password) {
  const user = { email, password };
  users.push(user);
  return user;
}

module.exports = { addUser };
