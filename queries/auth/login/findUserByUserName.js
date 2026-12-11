const findUser = `SELECT id,password FROM chat_app.users WHERE username=$1;`;

export default findUser;
