import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
} from "../../utils/helpers.js";
import "./Requests.css";

const RequestsList = () => {
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("received");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const [received, sent] = await Promise.all([
        getReceivedRequests(),
        getSentRequests(),
      ]);

      setReceivedRequests(received.requests || []);
      setSentRequests(sent.requests || []);
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      await acceptRequest(requestId);
      fetchRequests();
    } catch (error) {
      console.error("Failed to accept request:", error);
    }
  };

  const handleReject = async (requestId) => {
    try {
      await rejectRequest(requestId);
      fetchRequests();
    } catch (error) {
      console.error("Failed to reject request:", error);
    }
  };

  if (loading) return <div className="loading">Loading requests...</div>;

  return (
    <div className="requests-container">
      <h2>Exchange Requests</h2>

      <div className="tabs">
        <button
          className={`tab ${activeTab === "received" ? "active" : ""}`}
          onClick={() => setActiveTab("received")}
        >
          Received ({receivedRequests.length})
        </button>
        <button
          className={`tab ${activeTab === "sent" ? "active" : ""}`}
          onClick={() => setActiveTab("sent")}
        >
          Sent ({sentRequests.length})
        </button>
      </div>

      <div className="requests-list">
        {activeTab === "received" && (
          <>
            {receivedRequests.length === 0 ? (
              <div className="no-requests">No received requests yet</div>
            ) : (
              receivedRequests.map((req) => (
                <RequestCard
                  key={req._id}
                  request={req}
                  isReceived={true}
                  onAccept={() => handleAccept(req._id)}
                  onReject={() => handleReject(req._id)}
                />
              ))
            )}
          </>
        )}

        {activeTab === "sent" && (
          <>
            {sentRequests.length === 0 ? (
              <div className="no-requests">No sent requests yet</div>
            ) : (
              sentRequests.map((req) => (
                <RequestCard key={req._id} request={req} isReceived={false} />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

const RequestCard = ({ request, isReceived, onAccept, onReject }) => {
  const otherUser = isReceived ? request.senderId : request.receiverId;
  const statusColors = {
    pending: "#f59e0b",
    accepted: "#10b981",
    rejected: "#ef4444",
    completed: "#8b5cf6",
  };

  return (
    <div className="request-card">
      <div className="request-header">
        <img
          src={otherUser.profilePicture}
          alt={otherUser.name}
          className="request-avatar"
        />
        <div className="request-user">
          <h3>{otherUser.name}</h3>
          <p>{otherUser.location || "Location not specified"}</p>
        </div>
        <div
          className="request-status"
          style={{ backgroundColor: statusColors[request.status] }}
        >
          {request.status}
        </div>
      </div>

      <div className="request-skills">
        <div className="skill-exchange">
          <span className="skill-label">Offers to teach:</span>
          <span className="skill-value">{request.skillOffered}</span>
        </div>
        <div className="exchange-arrow">⇄</div>
        <div className="skill-exchange">
          <span className="skill-label">Wants to learn:</span>
          <span className="skill-value">{request.skillRequested}</span>
        </div>
      </div>

      {request.message && (
        <div className="request-message">
          <strong>Message:</strong>
          <p>{request.message}</p>
        </div>
      )}

      {isReceived && request.status === "pending" && (
        <div className="request-actions">
          <button className="accept-btn" onClick={onAccept}>
            Accept
          </button>
          <button className="reject-btn" onClick={onReject}>
            Reject
          </button>
        </div>
      )}

      {["accepted", "completed"].includes(request.status) && (
        <div className="request-actions">
          <Link to={`/chat?requestId=${request._id}`} className="accept-btn">
            Open Chat
          </Link>
        </div>
      )}
    </div>
  );
};

export default RequestsList;
