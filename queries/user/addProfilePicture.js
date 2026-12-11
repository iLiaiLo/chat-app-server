const addProfilePicture = `UPDATE chat_app.users SET profile_pic=$1 WHERE id=$2;`;

export default addProfilePicture;
