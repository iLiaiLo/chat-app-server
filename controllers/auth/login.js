import AppError from "../../errorHandlers/AppError.js";
import { pool } from "../../db/connection.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import findUser from "../../queries/auth/login/findUserByUserName.js";

const login = async (req, res, next) => {
  try {
    const { username, password } = res.locals.safeData;

    const exitingUser = await pool.query(findUser, [username]);

    if (!exitingUser.rowCount) {
      const error = new AppError(
        `user with username ${username} not found`,
        404,
      );
      return next(error);
    }

    const { id, password: hashedPassword } = exitingUser.rows[0];

    const passwordsAreSame = await bcrypt.compare(password, hashedPassword);

    if (!passwordsAreSame) {
      const error = new AppError("passwords did not match", 401);
      return next(error);
    }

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
      .status(200)
      .json({ message: "user logged in successfully" });
  } catch (error) {
    next(error);
  }
};

export default login;
