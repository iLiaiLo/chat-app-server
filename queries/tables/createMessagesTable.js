const createMessagesTable = `
CREATE TABLE IF NOT EXISTS chat_app.messages(
    id UUID PRIMARY KEY,
    sender_id UUID NOT NULL REFERENCES chat_app.users(id),
    receiver_id UUID NOT NULL REFERENCES chat_app.users(id),
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT valid_message CHECK (TRIM(message)!='')
);
`;

export default createMessagesTable;
