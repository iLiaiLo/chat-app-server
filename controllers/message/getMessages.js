import appCache from "../../cache/cache.js";
import { pool } from "../../db/connection.js";
import findMessages from "../../queries/messages/findMessages.js";

const getMessages = async (req, res, next) => {
  try {
    const { receiverId, cursor, limit } = res.locals.safeData;

    const senderId = req.user.id;

    const sortedIds = [senderId, receiverId]
      .sort((a, b) => a.localeCompare(b))
      .join(":");

    const cacheKey = `${sortedIds}:${cursor}:${limit}`;

    if (appCache.has(cacheKey)) {
      const data = appCache.get(cacheKey);
      return res.status(200).json(data);
    }

    const messageData = await pool.query(findMessages, [
      receiverId,
      senderId,
      cursor,
      limit + 1,
    ]);

    const hasMore = messageData.rows.length > limit;
    const messages = messageData.rows.slice(0, limit);

    const responseData = {
      data: messages,
      nextCursor: hasMore ? messages[messages.length - 1].id : null,
      hasMore,
    };

    appCache.set(cacheKey, responseData);

    return res.status(200).json(responseData);
  } catch (error) {
    next(error);
  }
};

export default getMessages;
