import { pool } from "../../db/connection.js";
import getUserByid from "../../queries/user/getUserByid.js";
import appCache from "../../cache/cache.js";
const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const cacheKey = `user:${userId}`;
    if (appCache.has(cacheKey)) {
      const data = appCache.get(cacheKey);
      return res.status(200).json(data);
    }
    const user = await pool.query(getUserByid, [userId]);
    const { username, email, profile_pic, created_at } = user.rows[0];
    const userData = { username, email, profile_pic, created_at };
    appCache.set(cacheKey, userData);
    return res.status(200).json(userData);
  } catch (error) {
    next(error);
  }
};

export default getUserProfile;
