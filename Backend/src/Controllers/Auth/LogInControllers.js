import UserModel from "../../Models/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function login(req, res) {
  try {
    const { Email, Password } = req.body;

    if (!Email || !Password) {
      return res.status(400).send("All fields are required");
    }

    const existingUser = await UserModel.findOne({ Email });
    if (!existingUser) {
      return res.status(400).send("Your Giving Credentials are incorrect");
    }

    const comparePassword = await bcrypt.compare(Password, existingUser.Password);
    if (!comparePassword) {
      return res.status(400).send("Your Giving Credentials are incorrect");
    }


    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      message: "Login success",
      token: token,
      user: {
        id: existingUser._id,
        FullName: existingUser.FullName,
        Email: existingUser.Email,
        profilePic: existingUser.profilePic
      }
    });

  } catch (err) {
    return res.status(500).send(err.message);
  }
}
