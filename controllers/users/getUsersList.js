import { pool } from "../../db/connection.js";
import appCache from "../../cache/cache.js";
import filterUserList from "../../queries/users/filterUserList.js";
const getUsersList = async (req, res, next) => {
  try {
    const { username, userToFind, cursor, limit } = res.locals.safeData;
    const viewerId = req.user.id;

    const viewKey = `${viewerId}:${cursor}:${limit}:${userToFind}`;
    if (appCache.has(viewKey)) {
      const data = appCache.get(viewKey);
      return res.status(200).json(data);
    }

    const userListData = await pool.query(filterUserList, [
      userToFind,
      username,
      cursor,
      limit + 1,
    ]);

    const hasMore = userListData.rows.length > limit;
    const users = userListData.rows.slice(0, limit);
    const data = {
      data: users,
      nextCursor: hasMore ? users[users.length - 1].username : null,
      hasMore,
    };

    appCache.set(viewKey, data);

    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export default getUsersList;
