const getUserByid = `SELECT username,email,profile_pic,created_at FROM chat_app.users WHERE id=$1;`;

export default getUserByid;
