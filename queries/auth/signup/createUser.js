const createUser = `INSERT INTO chat_app.users (id,username,email,password) VALUES ($1,$2,$3,$4);`;
export default createUser;
