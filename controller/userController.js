import { userInfo } from "../model/userModel.js";

//post method

export const create = async (req, res) => {
  try {
    const users = new userInfo(req.body);

    const { email } = users;

    const userExit = await userInfo.findOne({ email });
    if (userExit) {
      return res.status(400).json({
        message: " User already exists",
      });
    }

    const saveUser = await users.save();
    res.status(200).json(saveUser);
  } catch (error) {
    res.status(500).json({ message: "Internet server error......" });
  }
};

// get method

export const fetch = async (req, res) => {
  try {
    const userExit = await userInfo.find();
    if (userExit.length === 0) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    res.status(200).json(userExit);
  } catch (error) {
    res.status(500).json({ message: "Internet server error......" });
  }
};


// update method

// export const update = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const updateUser = await userInfo.findOne({ _id: id });
//     if (!updateUser) {
//      return res.status(404).json({
//         message: "user not found..",
//       });
//     }
//     const editUser = await userInfo.findByIdAndUpdate(id, req.body, {
//       new: true,
//     });
//     res.status(200).json({ editUser });
//   } catch (error) {
//     res.status(500).json({
//       message: "Internet server error.......",
//     });
//   }
// };




export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const oldUser = await userInfo.findOne({ _id: id });
    if (!oldUser) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    const updateUser = await userInfo.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updateUser);
  } catch (error) {
    res.status(500).json({
      message: "Internet server error........",
    });
  }
};
