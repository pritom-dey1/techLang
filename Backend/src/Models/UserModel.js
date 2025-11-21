import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema(
  {
    FullName: {
      type: String,
      required: true,
    },
    Email: {
      type: String,
      required: true,
      unique: true,
    },

    Password: {
      type: String,
      required: true,
    },
    Bio: {
      type: String,
      default: "",
    },
    NativeLanguage: {
      type: String,
      default: "",
    },
    LearningLanguage: {
      type: String,
      default: "",
    },
    profilePic : {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    onBoarding: {
      type: Boolean,
      default: false,
    },
    friends: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("Password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.Password = await bcrypt.hash(this.Password, salt);
    next();
  } catch (error) {
    next(error);
  }
});
const user = mongoose.model("User", userSchema);
export default user;
