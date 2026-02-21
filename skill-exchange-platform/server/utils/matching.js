import User from "../models/User.js";

/**
 * Find matching users for skill exchange
 * Returns users who have complementary skills
 */
export const findMatches = async (currentUserId) => {
  try {
    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      throw new Error("Current user not found");
    }

    const allUsers = await User.find({ _id: { $ne: currentUserId } });

    const matches = [];

    allUsers.forEach((user) => {
      // Check for mutual skill match
      const canTeach = currentUser.skillsTeach.some((skill) =>
        user.skillsLearn.includes(skill),
      );

      const canLearn = currentUser.skillsLearn.some((skill) =>
        user.skillsTeach.includes(skill),
      );

      if (canTeach && canLearn) {
        const youTeach = currentUser.skillsTeach.filter((s) =>
          user.skillsLearn.includes(s),
        );
        const youLearn = user.skillsTeach.filter((s) =>
          currentUser.skillsLearn.includes(s),
        );

        matches.push({
          user,
          matchType: "perfect",
          matchScore: calculateMatchScore(currentUser, user),
          matchedSkills: {
            youTeach,
            youLearn,
          },
        });
      } else if (canTeach || canLearn) {
        const youTeach = canTeach
          ? currentUser.skillsTeach.filter((s) => user.skillsLearn.includes(s))
          : [];
        const youLearn = canLearn
          ? user.skillsTeach.filter((s) => currentUser.skillsLearn.includes(s))
          : [];

        matches.push({
          user,
          matchType: "partial",
          matchScore: calculateMatchScore(currentUser, user),
          matchedSkills: {
            youTeach,
            youLearn,
          },
        });
      }
    });

    // Sort by match score (descending) and then by match type
    return matches.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.matchType === "perfect" ? -1 : 1;
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Calculate match score between two users
 * Score includes:
 * - Mutual matches (50 points each)
 * - Location match (20 points)
 * - High rating (10 points)
 */
export const calculateMatchScore = (currentUser, targetUser) => {
  let score = 0;

  // Perfect matches - mutual skills
  const mutualMatches = currentUser.skillsTeach.filter((skill) =>
    targetUser.skillsLearn.includes(skill),
  ).length;

  const reverseMatches = targetUser.skillsTeach.filter((skill) =>
    currentUser.skillsLearn.includes(skill),
  ).length;

  score += mutualMatches * 50;
  score += reverseMatches * 50;

  // Location bonus
  if (currentUser.location && targetUser.location) {
    if (currentUser.location === targetUser.location) {
      score += 20;
    }
  }

  // Rating bonus
  if (targetUser.rating >= 4.5) {
    score += 10;
  }

  return Math.min(score, 100);
};

/**
 * Search users by skill
 */
export const searchUsersBySkill = async (skill) => {
  try {
    const users = await User.find({
      $or: [{ skillsTeach: skill }, { skillsLearn: skill }],
    });

    return users;
  } catch (error) {
    throw error;
  }
};

/**
 * Filter users by criteria
 */
export const filterUsers = async (filters) => {
  try {
    const query = {};

    if (filters.skill) {
      query.$or = [
        { skillsTeach: filters.skill },
        { skillsLearn: filters.skill },
      ];
    }

    if (filters.location) {
      query.location = filters.location;
    }

    if (filters.minRating) {
      query.rating = { $gte: filters.minRating };
    }

    const users = await User.find(query);

    return users;
  } catch (error) {
    throw error;
  }
};
