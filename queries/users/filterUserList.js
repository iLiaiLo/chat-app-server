const filterUserList = `SELECT id,username
         FROM chat_app.users
         WHERE username ILIKE '%' || $1 || '%'
         AND username!=$2
         AND ($3::text IS NULL OR username > $3)
         ORDER BY username ASC
         LIMIT $4;`;

export default filterUserList;
