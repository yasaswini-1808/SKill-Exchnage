import Message from "../models/Message.js";
import Request from "../models/Request.js";

const canAccessRequestChat = (request, userId) => {
  if (!request) return false;
  const senderId =
    request.senderId?._id?.toString?.() || request.senderId?.toString?.();
  const receiverId =
    request.receiverId?._id?.toString?.() || request.receiverId?.toString?.();
  return senderId === userId || receiverId === userId;
};

export const getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;

    const requests = await Request.find({
      status: { $in: ["accepted", "completed"] },
      $or: [{ senderId: userId }, { receiverId: userId }],
    })
      .populate("senderId", "name profilePicture")
      .populate("receiverId", "name profilePicture")
      .sort({ updatedAt: -1 });

    const conversationPromises = requests.map(async (request) => {
      const lastMessage = await Message.findOne({ exchangeId: request._id })
        .sort({ createdAt: -1 })
        .lean();

      const isSender = request.senderId._id.toString() === userId;
      const otherUser = isSender ? request.receiverId : request.senderId;

      return {
        requestId: request._id,
        skillOffered: request.skillOffered,
        skillRequested: request.skillRequested,
        status: request.status,
        otherUser,
        lastMessage,
      };
    });

    const conversations = await Promise.all(conversationPromises);

    conversations.sort((a, b) => {
      const aTime = a.lastMessage?.createdAt
        ? new Date(a.lastMessage.createdAt).getTime()
        : 0;
      const bTime = b.lastMessage?.createdAt
        ? new Date(b.lastMessage.createdAt).getTime()
        : 0;
      return bTime - aTime;
    });

    res.status(200).json({
      message: "Conversations fetched successfully",
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getMessagesByRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const userId = req.user.userId;

    const request = await Request.findById(requestId)
      .populate("senderId", "name profilePicture")
      .populate("receiverId", "name profilePicture");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (!canAccessRequestChat(request, userId)) {
      return res.status(403).json({ message: "Not authorized for this chat" });
    }

    if (!["accepted", "completed"].includes(request.status)) {
      return res.status(400).json({
        message: "Chat is available only for accepted or completed requests",
      });
    }

    const messages = await Message.find({ exchangeId: requestId })
      .populate("senderId", "name profilePicture")
      .populate("receiverId", "name profilePicture")
      .sort({ createdAt: 1 });

    res.status(200).json({
      message: "Messages fetched successfully",
      request,
      count: messages.length,
      messages,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { message } = req.body;
    const userId = req.user.userId;

    if (!message?.trim()) {
      return res.status(400).json({ message: "Message text is required" });
    }

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (!canAccessRequestChat(request, userId)) {
      return res.status(403).json({ message: "Not authorized for this chat" });
    }

    if (!["accepted", "completed"].includes(request.status)) {
      return res.status(400).json({
        message: "Chat is available only for accepted or completed requests",
      });
    }

    const receiverId =
      request.senderId.toString() === userId
        ? request.receiverId
        : request.senderId;

    const newMessage = await Message.create({
      exchangeId: requestId,
      senderId: userId,
      receiverId,
      message: message.trim(),
    });

    const populatedMessage = await Message.findById(newMessage._id)
      .populate("senderId", "name profilePicture")
      .populate("receiverId", "name profilePicture");

    res.status(201).json({
      message: "Message sent successfully",
      chatMessage: populatedMessage,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
