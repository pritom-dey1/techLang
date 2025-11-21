import { generateStreamToken } from "../../Config/Stream.js";

export const getStreamTokenController = async (req, res) => {
    try {
        const token = generateStreamToken(req.user.id);
        res.status(200).json({ success: true, token });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error generating stream token" });
    }
}