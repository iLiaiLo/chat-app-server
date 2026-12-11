const findUserId = `SELECT id FROM chat_app.users WHERE username=$1;`;

export default findUserId;
