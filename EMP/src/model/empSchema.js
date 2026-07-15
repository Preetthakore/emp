const mongoose = require("mongoose");

const empSchema = new mongoose.Schema(
  {
    empName: {
      type: String,
      required: true,
    },

    empEmail: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "employee"],
      default: "employee",
    },
    photo: {
  type: String,
  default: "",
},

employeeCode: {
  type: String,
  unique: true,
},
  },
  {
    timestamps: true,
  }

);

module.exports = mongoose.model("employee", empSchema);