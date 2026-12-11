const createNewMessage = `INSERT INTO chat_app.messages (id,sender_id,receiver_id,message) VALUES ($1,$2,$3,$4);`;

export default createNewMessage;
