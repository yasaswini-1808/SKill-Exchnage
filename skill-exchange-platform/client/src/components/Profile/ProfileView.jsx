import { useState, useEffect } from "react";
import {
  getUserProfile,
  updateUserProfile,
  addSkills,
  removeSkill,
} from "../../utils/helpers.js";
import "./Profile.css";

const ProfileView = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newSkill, setNewSkill] = useState("");
  const [skillType, setSkillType] = useState("teach");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getUserProfile();
      setUser(data.user);
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;

    try {
      const skillsTeach = skillType === "teach" ? [newSkill] : [];
      const skillsLearn = skillType === "learn" ? [newSkill] : [];

      const result = await addSkills(skillsTeach, skillsLearn);
      setUser(result.user);
      setNewSkill("");
    } catch (error) {
      console.error("Failed to add skill:", error);
    }
  };

  const handleRemoveSkill = async (skill, type) => {
    try {
      const result = await removeSkill(skill, type);
      setUser(result.user);
    } catch (error) {
      console.error("Failed to remove skill:", error);
    }
  };

  const handleUpdateProfile = async (updates) => {
    try {
      const result = await updateUserProfile(updates);
      setUser(result.user);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;
  if (!user) return <div className="error-message">Failed to load profile</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={user.profilePicture}
          alt={user.name}
          className="profile-image"
        />
        <div className="profile-basic">
          <h1>{user.name}</h1>
          <p className="profile-location">
            {user.location || "Location not set"}
          </p>
          <div className="profile-stats">
            <div className="stat">
              <strong>{user.totalExchanges}</strong>
              <span>Exchanges</span>
            </div>
            <div className="stat">
              <strong>{user.rating.toFixed(1)}</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>
        <button onClick={() => setIsEditing(!isEditing)} className="edit-btn">
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {isEditing && (
        <ProfileEditForm user={user} onUpdate={handleUpdateProfile} />
      )}

      <div className="profile-bio">
        <h3>About</h3>
        <p>{user.bio || "No bio added yet"}</p>
      </div>

      <div className="skills-section">
        <div className="skill-category">
          <h3>Skills I Can Teach</h3>
          <div className="skills-list">
            {user.skillsTeach && user.skillsTeach.length > 0 ? (
              user.skillsTeach.map((skill) => (
                <div key={skill} className="skill-item teach">
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill, "teach")}
                    className="remove-skill"
                  >
                    ✕
                  </button>
                </div>
              ))
            ) : (
              <p className="no-skills">No skills added yet</p>
            )}
          </div>
        </div>

        <div className="skill-category">
          <h3>Skills I Want to Learn</h3>
          <div className="skills-list">
            {user.skillsLearn && user.skillsLearn.length > 0 ? (
              user.skillsLearn.map((skill) => (
                <div key={skill} className="skill-item learn">
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill, "learn")}
                    className="remove-skill"
                  >
                    ✕
                  </button>
                </div>
              ))
            ) : (
              <p className="no-skills">No skills added yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="add-skill-section">
        <h3>Add New Skill</h3>
        <form onSubmit={handleAddSkill} className="add-skill-form">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Enter a skill"
            className="skill-input"
          />
          <select
            value={skillType}
            onChange={(e) => setSkillType(e.target.value)}
            className="skill-type-select"
          >
            <option value="teach">Can Teach</option>
            <option value="learn">Want to Learn</option>
          </select>
          <button type="submit" className="add-skill-btn">
            Add Skill
          </button>
        </form>
      </div>
    </div>
  );
};

const ProfileEditForm = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    bio: user.bio,
    location: user.location,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <form className="profile-edit-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="City, Country"
        />
      </div>

      <div className="form-group">
        <label>Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          placeholder="Tell us about yourself"
          rows="4"
        />
      </div>

      <button type="submit" className="save-btn">
        Save Changes
      </button>
    </form>
  );
};

export default ProfileView;
