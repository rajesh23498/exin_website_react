const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  fullname: String,
  email: String,
  number: String,
  message: String,
});

module.exports = mongoose.model("Contact", contactSchema);
