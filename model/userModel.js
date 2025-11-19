import mongoose from "mongoose";


const userData = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
  },
  address: {
    type: String,
    require: true,
  },
});

export const userInfo = mongoose.model("userInfo", userData);



