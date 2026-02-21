import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  getConversations,
  getChatMessages,
  sendChatMessage,
} from "../../utils/helpers.js";
import "./Chat.css";

const ChatPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [conversations, setConversations] = useState([]);
  const [selectedRequestId, setSelectedRequestId] = useState("");
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (!selectedRequestId) return;
    loadMessages(selectedRequestId);
    const intervalId = setInterval(() => {
      loadMessages(selectedRequestId, true);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [selectedRequestId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectedConversation = useMemo(
    () =>
      conversations.find(
        (conversation) =>
          conversation.requestId?.toString() === selectedRequestId,
      ),
    [conversations, selectedRequestId],
  );

  const loadConversations = async () => {
    try {
      setLoadingConversations(true);
      setError("");
      const data = await getConversations();
      const items = data.conversations || [];
      setConversations(items);

      const requestIdFromQuery = searchParams.get("requestId");
      const requestExists = items.some(
        (item) => item.requestId?.toString() === requestIdFromQuery,
      );

      const nextRequestId = requestExists
        ? requestIdFromQuery
        : items[0]?.requestId?.toString() || "";

      setSelectedRequestId(nextRequestId);
      if (nextRequestId) {
        setSearchParams({ requestId: nextRequestId });
      }
    } catch (err) {
      setError(err?.message || "Failed to load conversations");
    } finally {
      setLoadingConversations(false);
    }
  };

  const loadMessages = async (requestId, isSilent = false) => {
    try {
      if (!isSilent) {
        setLoadingMessages(true);
      }
      setError("");
      const data = await getChatMessages(requestId);
      setMessages(data.messages || []);
    } catch (err) {
      if (!isSilent) {
        setError(err?.message || "Failed to load messages");
      }
    } finally {
      if (!isSilent) {
        setLoadingMessages(false);
      }
    }
  };

  const handleSelectConversation = (requestId) => {
    setSelectedRequestId(requestId);
    setSearchParams({ requestId });
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (!selectedRequestId || !newMessage.trim()) return;

    try {
      setSending(true);
      setError("");
      await sendChatMessage(selectedRequestId, newMessage);
      setNewMessage("");
      await loadMessages(selectedRequestId, true);
      await loadConversations();
    } catch (err) {
      setError(err?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  if (loadingConversations) {
    return <div className="chat-loading">Loading chats...</div>;
  }

  return (
    <div className="chat-page">
      <h2>Chat</h2>
      {error && <div className="chat-error">{error}</div>}

      <div className="chat-layout">
        <aside className="chat-sidebar">
          {conversations.length === 0 ? (
            <div className="chat-empty">No active chats yet.</div>
          ) : (
            conversations.map((conversation) => {
              const requestId = conversation.requestId?.toString();
              const isActive = requestId === selectedRequestId;
              return (
                <button
                  key={requestId}
                  className={`chat-conversation-item ${isActive ? "active" : ""}`}
                  onClick={() => handleSelectConversation(requestId)}
                >
                  <img
                    src={conversation.otherUser?.profilePicture}
                    alt={conversation.otherUser?.name}
                    className="chat-avatar"
                  />
                  <div className="chat-conversation-meta">
                    <h4>{conversation.otherUser?.name}</h4>
                    <p>
                      {conversation.lastMessage?.message ||
                        "No messages yet. Say hello!"}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        <section className="chat-main">
          {!selectedConversation ? (
            <div className="chat-empty">Select a conversation to start.</div>
          ) : (
            <>
              <div className="chat-main-header">
                <img
                  src={selectedConversation.otherUser?.profilePicture}
                  alt={selectedConversation.otherUser?.name}
                  className="chat-avatar"
                />
                <div>
                  <h3>{selectedConversation.otherUser?.name}</h3>
                  <p>
                    {selectedConversation.skillOffered} ⇄{" "}
                    {selectedConversation.skillRequested}
                  </p>
                </div>
              </div>

              <div className="chat-messages">
                {loadingMessages ? (
                  <div className="chat-loading">Loading messages...</div>
                ) : messages.length === 0 ? (
                  <div className="chat-empty">Start this conversation.</div>
                ) : (
                  messages.map((message) => {
                    const currentUserId = JSON.parse(
                      localStorage.getItem("user") || "{}",
                    )?._id;
                    const isMine = message.senderId?._id === currentUserId;
                    return (
                      <div
                        key={message._id}
                        className={`chat-message ${isMine ? "mine" : "theirs"}`}
                      >
                        <p>{message.message}</p>
                        <span>
                          {new Date(message.createdAt).toLocaleString()}
                        </span>
                      </div>
                    );
                  })
                )}
                <div ref={bottomRef} />
              </div>

              <form className="chat-input-row" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(event) => setNewMessage(event.target.value)}
                  disabled={sending}
                />
                <button type="submit" disabled={sending || !newMessage.trim()}>
                  {sending ? "Sending..." : "Send"}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default ChatPage;
