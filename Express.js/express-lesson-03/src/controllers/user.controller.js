// Temporary in-memory data for learning.
// This data resets whenever the server restarts.
const users = [
  { id: 1, name: "Ali", email: "ali@example.com" },
  { id: 2, name: "Sara", email: "sara@example.com" },
];

function getUsers(req, res) {
  return res.status(200).json({
    success: true,
    results: users.length,
    data: users,
  });
}

function getUserById(req, res) {
  const userId = Number(req.params.id);

  if (!Number.isInteger(userId)) {
    return res.status(400).json({
      success: false,
      message: "User id must be a number",
    });
  }

  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: user,
  });
}

function createUser(req, res) {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Please provide name and email",
    });
  }

  const newUser = {
    id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
    name,
    email,
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
};
