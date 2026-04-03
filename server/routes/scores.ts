import { RequestHandler } from "express";
import { GolfScore, GolfScoreInput, UserScoresResponse } from "@shared/api";

/**
 * Mock scores storage
 */
const mockScores: Map<string, GolfScore[]> = new Map();

export const handleAddScore: RequestHandler<unknown, GolfScore, GolfScoreInput> = (req, res) => {
  const userId = (req as any).userId || "user-123";
  const { score, date, courseName } = req.body;

  // Validation
  if (!score || !date) {
    return res.status(400).json({
      error: "Missing required fields (score, date)",
    } as any);
  }

  if (score < 1 || score > 45) {
    return res.status(400).json({
      error: "Score must be between 1 and 45 (Stableford format)",
    } as any);
  }

  // Create new score
  const newScore: GolfScore = {
    id: `score-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    score,
    date,
    courseName: courseName || "Unknown Course",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Get user's scores or create new array
  const userScores = mockScores.get(userId) || [];

  // Keep only latest 5 scores
  const updatedScores = [newScore, ...userScores].slice(0, 5);
  mockScores.set(userId, updatedScores);

  res.status(201).json(newScore);
};

export const handleGetScores: RequestHandler<unknown, UserScoresResponse> = (req, res) => {
  const userId = (req as any).userId || "user-123";
  const scores = mockScores.get(userId) || [];

  res.json({ scores });
};

export const handleDeleteScore: RequestHandler = (req, res) => {
  const { scoreId } = req.params;
  const userId = (req as any).userId || "user-123";

  const userScores = mockScores.get(userId) || [];
  const updatedScores = userScores.filter((s) => s.id !== scoreId);

  if (userScores.length === updatedScores.length) {
    return res.status(404).json({
      error: "Score not found",
    });
  }

  mockScores.set(userId, updatedScores);

  res.json({ message: "Score deleted successfully" });
};
