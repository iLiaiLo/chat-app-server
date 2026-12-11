const findMessages = `SELECT id,message,created_at FROM chat_app.messages
WHERE ((receiver_id=$1 AND sender_id=$2) OR (receiver_id=$2 AND sender_id=$1)) AND ($3::uuid IS NULL OR id<$3)
ORDER BY id DESC LIMIT $4;`;

export default findMessages;
