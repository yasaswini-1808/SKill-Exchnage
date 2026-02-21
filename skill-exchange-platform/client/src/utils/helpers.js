import api from "../services/api.js";

// Register user
export const registerUser = async (name, email, password, confirmPassword) => {
  try {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
      confirmPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    const response = await api.get("/users/profile");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Update user profile
export const updateUserProfile = async (profileData) => {
  try {
    const response = await api.put("/users/profile", profileData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Add skills
export const addSkills = async (skillsTeach, skillsLearn) => {
  try {
    const response = await api.post("/users/skills", {
      skillsTeach,
      skillsLearn,
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Remove skill
export const removeSkill = async (skill, type) => {
  try {
    const response = await api.delete("/users/skills", {
      data: { skill, type },
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get all users
export const getAllUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Send exchange request
export const sendExchangeRequest = async (
  receiverId,
  skillOffered,
  skillRequested,
  message,
) => {
  try {
    const response = await api.post("/requests", {
      receiverId,
      skillOffered,
      skillRequested,
      message,
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get received requests
export const getReceivedRequests = async () => {
  try {
    const response = await api.get("/requests/received");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get sent requests
export const getSentRequests = async () => {
  try {
    const response = await api.get("/requests/sent");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Accept request
export const acceptRequest = async (requestId) => {
  try {
    const response = await api.put(`/requests/${requestId}/accept`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Reject request
export const rejectRequest = async (requestId) => {
  try {
    const response = await api.put(`/requests/${requestId}/reject`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Complete request
export const completeRequest = async (requestId) => {
  try {
    const response = await api.put(`/requests/${requestId}/complete`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get matches
export const getMatches = async () => {
  try {
    const response = await api.get("/match");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Search users by skill
export const searchUsersBySkill = async (skill) => {
  try {
    const response = await api.get("/match/search", {
      params: { skill },
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Filter users
export const filterUsers = async (filters) => {
  try {
    const response = await api.post("/match/filter", filters);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get chat conversations
export const getConversations = async () => {
  try {
    const response = await api.get("/chat/conversations");
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Get messages for a request conversation
export const getChatMessages = async (requestId) => {
  try {
    const response = await api.get(`/chat/${requestId}/messages`);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Send message to request conversation
export const sendChatMessage = async (requestId, message) => {
  try {
    const response = await api.post(`/chat/${requestId}/messages`, { message });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export default api;
