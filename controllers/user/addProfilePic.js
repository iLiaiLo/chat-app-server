import { pool } from "../../db/connection.js";
import addProfilePicture from "../../queries/user/addProfilePicture.js";

const addProfilePic = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { filename } = req.file;
    const dest = process.env.IMG_DEST;
    const avatarUrl = dest + filename;
    await pool.query(addProfilePicture, [avatarUrl, userId]);

    return res.status(201).json({
      message: "profile picture successfully uploaded",
      avatar: avatarUrl,
    });
  } catch (error) {
    next(error);
  }
};

export default addProfilePic;
