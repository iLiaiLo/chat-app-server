import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { pool } from "../../db/connection.js";
import findUser from "../../queries/auth/signup/findUserByEmail.js";

import AppError from "../../errorHandlers/AppError.js";
import createUser from "../../queries/auth/signup/createUser.js";
const signup = async (req, res, next) => {
  try {
    const { username, email, password } = res.locals.safeData;

    const existingUser = await pool.query(findUser, [email]);

    if (existingUser.rowCount) {
      const error = new AppError(
        `user with email ${email} already exists`,
        409,
      );
      return next(error);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const id = crypto.randomUUID();

    await pool.query(createUser, [id, username, email, hashedPassword]);

    const token = jwt.sign({ id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "15m",
      algorithm: "HS256",
    });

    return res
      .cookie("token", token, {
        maxAge: 15 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .status(201)
      .json({ message: "user created successfully and logged in" });
  } catch (error) {
    next(error);
  }
};

export default signup;
