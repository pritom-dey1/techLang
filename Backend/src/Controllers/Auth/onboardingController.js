import { upsertStreamUser } from "../../Config/Stream.js"
import User from "../../Models/UserModel.js"

export async function onboarding(req, res) {
  try {
    console.log("REQ.BODY:", req.body)
    console.log("REQ.USER:", req.user)

    const userId = req.user._id
    const { FullName, Bio, NativeLanguage, LearningLanguage, location } = req.body

    if (!FullName || !Bio || !NativeLanguage || !LearningLanguage || !location) {
      return res.status(400).send("All fields are required")
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { FullName, Bio, NativeLanguage, LearningLanguage, location, onBoarding: true },
      { new: true }
    )

    if (!updatedUser) {
      return res.status(404).send("User not found")
    }
    try {
            upsertStreamUser({
        id: updatedUser._id.toString(),
        name: updatedUser.FullName,
        image: updatedUser.profilePic,
        
        
    },
console.log("updated"))
    } catch (error) {
        console.log(error);
    }
    res.status(200).json({
      message: "Onboarding completed successfully",
      user: updatedUser
    })
  } catch (error) {
    console.log(error)
    res.status(500).send("Server error")
  }


}
