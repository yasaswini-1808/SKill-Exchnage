import { useEffect, useState } from "react";
import { getMatches, sendExchangeRequest } from "../../utils/helpers.js";
import "./Match.css";

const MatchList = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const data = await getMatches();
        setMatches(data.matches || []);
      } catch (err) {
        setError(err.message || "Failed to load matches");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) return <div className="loading">Loading matches...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (matches.length === 0)
    return (
      <div className="no-matches">No matches found yet. Add more skills!</div>
    );

  return (
    <div className="match-list">
      <h2>Perfect Matches For You</h2>
      <div className="matches-grid">
        {matches.map((match) => (
          <MatchCard key={match.user._id} match={match} />
        ))}
      </div>
    </div>
  );
};

const MatchCard = ({ match }) => {
  const { user, matchType, matchScore, matchedSkills } = match;
  const [sending, setSending] = useState(false);
  const [sentMessage, setSentMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSendRequest = async () => {
    try {
      setErrorMessage("");
      setSending(true);
      const skillToTeach = matchedSkills?.youTeach?.[0] || "";
      const skillToLearn = matchedSkills?.youLearn?.[0] || "";

      if (!skillToTeach && !skillToLearn) {
        throw new Error("No matching skills to exchange");
      }

      console.log("Sending request:", {
        receiverId: user._id,
        skillOffered: skillToTeach,
        skillRequested: skillToLearn,
      });

      await sendExchangeRequest(
        user._id,
        skillToTeach,
        skillToLearn,
        `Hi! I'd like to exchange skills with you.`,
      );

      setSentMessage("✅ Request sent!");
      setTimeout(() => setSentMessage(""), 3000);
    } catch (error) {
      console.error("Error sending request:", error);
      setErrorMessage(error.message || "Failed to send request");
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={`match-card ${matchType}`}>
      <div className="match-header">
        <img
          src={user.profilePicture || "https://via.placeholder.com/50"}
          alt={user.name}
          className="match-avatar"
        />
        <div className="match-info">
          <h3>{user.name}</h3>
          <p className="match-location">
            {user.location || "Location not specified"}
          </p>
          <div className="match-score">Match: {matchScore}%</div>
        </div>
        <span className={`match-badge ${matchType}`}>{matchType}</span>
      </div>

      <p className="match-bio">{user.bio}</p>

      <div className="matched-skills">
        {matchedSkills.youTeach.length > 0 && (
          <div className="skill-section">
            <strong>You teach:</strong>
            <div className="skills-tags">
              {matchedSkills.youTeach.map((skill) => (
                <span key={skill} className="skill-tag teach">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {matchedSkills.youLearn.length > 0 && (
          <div className="skill-section">
            <strong>You learn:</strong>
            <div className="skills-tags">
              {matchedSkills.youLearn.map((skill) => (
                <span key={skill} className="skill-tag learn">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="match-footer">
        <span className="rating">
          ⭐ {user.rating ? user.rating.toFixed(1) : "0.0"}
        </span>
        <button
          className="send-request-btn"
          onClick={handleSendRequest}
          disabled={sending}
        >
          {sending ? "Sending..." : "Send Exchange Request"}
        </button>
        {sentMessage && <span className="sent-message">{sentMessage}</span>}
        {errorMessage && (
          <span className="error-message-inline">{errorMessage}</span>
        )}
      </div>
    </div>
  );
};

export default MatchList;
