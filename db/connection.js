import { Pool } from "pg";
import createAppSchema from "../queries/schemas/createChatAppSchema.js";
import createUsersTable from "../queries/tables/createUsersTable.js";
import createMessagesTable from "../queries/tables/createMessagesTable.js";

const CONNECTION_STRING = process.env.CONNECTION_STRING;
const pool = new Pool({
  connectionString: CONNECTION_STRING,
});

const rollbackTransaction = async (client) => {
  if (!client) {
    console.log("Database client is not available");
    return;
  }
  try {
    await client.query("ROLLBACK");
  } catch (error) {
    console.error("Rollback failed:", error.message);
  }
};

const connectToDb = async () => {
  let client;
  let transactionIsStarted = false;
  try {
    client = await pool.connect();

    await client.query("BEGIN");
    transactionIsStarted = true;

    await client.query(createAppSchema);
    await client.query(createUsersTable);
    await client.query(createMessagesTable);

    await client.query("COMMIT");

    console.log("successfully connected to database!");
  } catch (error) {
    console.log("error during database connection " + error.message);
    if (transactionIsStarted) {
      await rollbackTransaction(client);
    }
    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
};

export { connectToDb, pool };
