const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  Email: String,
  Phone: String,
});
const User = mongoose.model("User", userSchema);
module.exports = { User };


