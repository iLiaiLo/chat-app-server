import "../config/appConfig.js";

import http from "http";

import express from "express";

import { connectToDb } from "../db/connection.js";

const app = express();

const server = http.createServer(app);
const PORT = process.env.PORT;

const runServer = () => {
  server.listen(PORT, () => console.log(`server is running on port ${PORT}`));
};

const startApp = async () => {
  try {
    await connectToDb();
    runServer();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export { app, startApp, server };
