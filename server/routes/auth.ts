import { RequestHandler } from "express";
import { AuthResponse, SignupRequest, LoginRequest, User } from "@shared/api";
import { hashPassword, verifyPassword, generateToken } from "../auth";

/**
 * Mock database - in production, use real database
 * For now, storing users in memory (will be lost on restart)
 */
const mockUsers: Map<
  string,
  {
    id: string;
    email: string;
    passwordHash: string;
    firstName: string;
    lastName: string;
    charityId: string;
    charityContributionPercent: number;
    createdAt: string;
  }
> = new Map();

/**
 * Initialize with demo user
 */
export function initDemoUsers() {
  const demoUserId = "demo-user-001";
  mockUsers.set("demo@example.com", {
    id: demoUserId,
    email: "demo@example.com",
    passwordHash: hashPassword("demo123"),
    firstName: "John",
    lastName: "Doe",
    charityId: "charity-001",
    charityContributionPercent: 15,
    createdAt: new Date().toISOString(),
  });
}

export const handleSignup: RequestHandler<
  unknown,
  AuthResponse,
  SignupRequest
> = (req, res) => {
  const { email, password, firstName, lastName, charityId, charityContributionPercent } =
    req.body;

  // Validation
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({
      error: "Missing required fields",
    } as any);
  }

  // Check if user already exists
  if (mockUsers.has(email)) {
    return res.status(400).json({
      error: "User already exists",
    } as any);
  }

  // Create new user
  const userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const passwordHash = hashPassword(password);

  mockUsers.set(email, {
    id: userId,
    email,
    passwordHash,
    firstName,
    lastName,
    charityId,
    charityContributionPercent: charityContributionPercent || 10,
    createdAt: new Date().toISOString(),
  });

  // Generate token
  const token = generateToken(userId, email);

  const user: User = {
    id: userId,
    email,
    firstName,
    lastName,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  res.status(201).json({ token, user });
};

export const handleLogin: RequestHandler<
  unknown,
  AuthResponse,
  LoginRequest
> = (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    } as any);
  }

  // Find user
  const userData = mockUsers.get(email);
  if (!userData || !verifyPassword(password, userData.passwordHash)) {
    return res.status(401).json({
      error: "Invalid email or password",
    } as any);
  }

  // Generate token
  const token = generateToken(userData.id, email);

  const user: User = {
    id: userData.id,
    email: userData.email,
    firstName: userData.firstName,
    lastName: userData.lastName,
    createdAt: userData.createdAt,
    updatedAt: new Date().toISOString(),
  };

  res.json({ token, user });
};

/**
 * Get current user (requires auth token)
 */
export const handleGetCurrentUser: RequestHandler = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  // In a real app, verify the token properly
  // For now, this is a simplified version
  const userData = Array.from(mockUsers.values()).find(
    (u) => u.email === (req as any).user?.email
  );

  if (!userData) {
    return res.status(401).json({
      error: "User not found",
    });
  }

  const user: User = {
    id: userData.id,
    email: userData.email,
    firstName: userData.firstName,
    lastName: userData.lastName,
    createdAt: userData.createdAt,
    updatedAt: new Date().toISOString(),
  };

  res.json(user);
};
