import user from "../../Models/UserModel.js";

export const recommendableUsersController = async (req, res) => {
  try {
    const userId = req.user.id;
    const carnetUser = req.user;
    const recommendableUsers = await user.find({
        $and:[
            { _id: { $ne: userId } },
            { $id: { $nin: carnetUser.friends } },
            { onBoarding: true }
        ]
    })
    res.status(200).json(recommendableUsers);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error fetching recommendable users",
    });
  }
}