const mongoose = require("mongoose");

const todoItemSchema = mongoose.Schema(
  {
    task: { type: String, required: true },
    date: Date,
    completed: { type: Boolean, default: false },
  },
  { timeStamps: true }
);

module.exports = mongoose.model("TodoItems", todoItemSchema);
