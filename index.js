import express from "express";
import cookieParser from "cookie-parser";
import compression from "http-compression";
import { app, startApp } from "./init/start.js";

import verifyToken from "./middlewares/auth/verifyToken.js";

import authRouter from "./routes/authRouter.js";
import userRouter from "./routes/userRouter.js";
import messageRouter from "./routes/messageRouter.js";
import usersRouter from "./routes/usersRouter.js";
import errorHandler from "./errorHandlers/errorHandler.js";

app.use(compression());

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", verifyToken, userRouter);
app.use("/api/messages", verifyToken, messageRouter);
app.use("/api/users", verifyToken, usersRouter);

app.use(errorHandler);

startApp();
