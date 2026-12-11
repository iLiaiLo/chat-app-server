const logout = (req, res, next) => {
  try {
    return res
      .clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      })
      .status(200)
      .json({ message: "user logged out successfully" });
  } catch (error) {
    next(error);
  }
};

export default logout;
