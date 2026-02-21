import Request from "../models/Request.js";
import User from "../models/User.js";

// Send exchange request
export const sendRequest = async (req, res) => {
  try {
    const { receiverId, skillOffered, skillRequested, message } = req.body;

    // Validation
    if (!receiverId || !skillOffered || !skillRequested) {
      return res.status(400).json({
        message: "receiverId, skillOffered, and skillRequested are required",
      });
    }

    // Check if receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    // Create request
    const exchangeRequest = new Request({
      senderId: req.user.userId,
      receiverId,
      skillOffered,
      skillRequested,
      message: message || "",
    });

    await exchangeRequest.save();

    res.status(201).json({
      message: "Exchange request sent successfully",
      request: exchangeRequest,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get received requests
export const getReceivedRequests = async (req, res) => {
  try {
    const requests = await Request.find({ receiverId: req.user.userId })
      .populate("senderId", "-password")
      .populate("receiverId", "-password")
      .sort({ createdDate: -1 });

    res.status(200).json({
      message: "Received requests retrieved successfully",
      count: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get sent requests
export const getSentRequests = async (req, res) => {
  try {
    const requests = await Request.find({ senderId: req.user.userId })
      .populate("senderId", "-password")
      .populate("receiverId", "-password")
      .sort({ createdDate: -1 });

    res.status(200).json({
      message: "Sent requests retrieved successfully",
      count: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Accept request
export const acceptRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findByIdAndUpdate(
      requestId,
      { status: "accepted", updatedDate: new Date() },
      { new: true },
    )
      .populate("senderId", "-password")
      .populate("receiverId", "-password");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({
      message: "Request accepted successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Reject request
export const rejectRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findByIdAndUpdate(
      requestId,
      { status: "rejected", updatedDate: new Date() },
      { new: true },
    )
      .populate("senderId", "-password")
      .populate("receiverId", "-password");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.status(200).json({
      message: "Request rejected successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Complete request
export const completeRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findByIdAndUpdate(
      requestId,
      { status: "completed", updatedDate: new Date() },
      { new: true },
    )
      .populate("senderId", "-password")
      .populate("receiverId", "-password");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Increment totalExchanges for both users
    await User.findByIdAndUpdate(request.senderId, {
      $inc: { totalExchanges: 1 },
    });
    await User.findByIdAndUpdate(request.receiverId, {
      $inc: { totalExchanges: 1 },
    });

    res.status(200).json({
      message: "Request completed successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
