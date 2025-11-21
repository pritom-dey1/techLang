import AddFriend from "../../Models/addFriend.js";
import User from "../../Models/UserModel.js";
export const AddFriendController = async (req, res) => {
    try {
         const myId = req.user.id;
  const { id } = req.params;
  if (myId === id) {
    return res.status(400).json({
      success: false,
      message: "You cannot add yourself as a friend",
    });
  }
  const recipientUser = await User.findById(id);
  if (!recipientUser) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
  if(recipientUser.friends.includes(myId)){
    return res.status(400).json({
      success: false,
      message: "User is already your friend",
    });
  }
  const existingUser = await AddFriend.findOne({
    $or:[
        {senderId: myId, recipientId: id},
        {senderId: id, recipientId: myId}
    ]
  })
    if (existingUser) {
        return res.status(400).json({
        success: false,
        message: "Friend request already exists",
      });
    }
    const newFriendRequest = await AddFriend.create({
      senderId: myId,
      recipientId: id,
    });
    res.status(200).json({
      success: true,
      message: "Friend request sent successfully",
      data: newFriendRequest,
    });
    } catch (error) {
        console.log(error);
    res.status(500).json({
      success: false,
      message: "Error sending friend request",
    })};
};
