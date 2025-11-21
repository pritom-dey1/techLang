import { upsertStreamUser } from "../../Config/Stream.js";
import user from "../../Models/UserModel.js";
import jwt from "jsonwebtoken";

export async function signup(req, res) {
    const { FullName, Email, Password } = req.body;

    try {
        if (!Email || !FullName || !Password) {
            return res.status(400).send("All fields are required");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(Email)) {
            return res.status(400).send("Invalid email format");
        }

        if (Password.length < 6) {
            return res.status(400).send("Password must be at least 6 characters long");
        }

        const existingUser = await user.findOne({ Email });
        if (existingUser) {
            return res.status(400).send("User already exists");
        }

        const idx = Math.floor(Math.random() * 100) + 1;
        const RandomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;

        const newUser = await user.create({
            FullName,
            Email,
            Password,
            profilePic: RandomAvatar
        });
        try{
                    await upsertStreamUser({
            id: newUser._id.toString(),
            name: newUser.FullName,
            image: newUser.profilePic,
            email: newUser.Email

        })
        console.log("stream user created");
        }catch(err){
            console.log("stream user creation failed", err);
        }
        const token = jwt.sign(
            { userId: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("jwt", token, {
            httpOnly: true,
            maxAge:7 * 24 * 60 * 60 * 1000,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });
        res.status(201).send("User created successfully");

    } catch (error) {
        res.status(500).send("Server error");
    }
}
