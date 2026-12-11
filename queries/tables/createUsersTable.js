const createUsersTable = `
CREATE TABLE IF NOT EXISTS chat_app.users
(
    id UUID PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    profile_pic TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT valid_username CHECK (TRIM(username)!=''), 
    CONSTRAINT valid_email CHECK (email ~ '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'),
    CONSTRAINT valid_profile_pic CHECK (profile_pic='' OR profile_pic ~ '^https?://.+')
);
`;

export default createUsersTable;
