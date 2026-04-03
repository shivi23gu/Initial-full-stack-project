/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

// ============================================================================
// AUTH TYPES
// ============================================================================

export interface SignupRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  charityId: string;
  charityContributionPercent: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// ============================================================================
// USER TYPES
// ============================================================================

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  subscriptionStatus: "active" | "inactive" | "cancelled";
  subscriptionRenewalDate?: string;
  charityId: string;
  charityContributionPercent: number;
  totalWinnings: number;
}

// ============================================================================
// SUBSCRIPTION TYPES
// ============================================================================

export type SubscriptionPlan = "monthly" | "yearly";

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: "active" | "inactive" | "cancelled" | "past_due";
  amount: number;
  stripeSubscriptionId?: string;
  startDate: string;
  renewalDate: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionResponse {
  id: string;
  plan: SubscriptionPlan;
  status: "active" | "inactive" | "cancelled" | "past_due";
  amount: number;
  renewalDate: string;
  cancelledAt?: string;
}

// ============================================================================
// GOLF SCORE TYPES
// ============================================================================

export interface GolfScore {
  id: string;
  userId: string;
  score: number;
  date: string;
  courseId?: string;
  courseName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GolfScoreInput {
  score: number;
  date: string;
  courseName?: string;
}

export interface UserScoresResponse {
  scores: GolfScore[];
}

// ============================================================================
// CHARITY TYPES
// ============================================================================

export interface Charity {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  websiteUrl?: string;
  registrationNumber?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CharityWithUserContribution extends Charity {
  userContributionPercent: number;
}

export interface CharitiesResponse {
  charities: Charity[];
}

// ============================================================================
// DRAW TYPES
// ============================================================================

export type DrawLogic = "random" | "algorithmic";

export interface Draw {
  id: string;
  month: string;
  drawLogic: DrawLogic;
  status: "pending" | "simulated" | "published" | "archived";
  winningNumbers: number[];
  createdAt: string;
  updatedAt: string;
}

export interface DrawResult {
  drawId: string;
  matchType: "5-match" | "4-match" | "3-match";
  winners: DrawWinner[];
  poolSize: number;
  prizePerWinner: number;
}

export interface DrawWinner {
  id: string;
  drawId: string;
  userId: string;
  userName: string;
  matchType: "5-match" | "4-match" | "3-match";
  prizeAmount: number;
  status: "pending" | "verified" | "paid";
  proofSubmittedAt?: string;
  paidAt?: string;
}

// ============================================================================
// WINNER VERIFICATION TYPES
// ============================================================================

export interface WinnerVerification {
  id: string;
  drawWinnerId: string;
  proofImageUrl: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface UserWinningsResponse {
  totalWinnings: number;
  wins: DrawWinner[];
}

// ============================================================================
// DASHBOARD TYPES
// ============================================================================

export interface DashboardResponse {
  user: UserProfile;
  subscription: SubscriptionResponse;
  scores: GolfScore[];
  selectedCharity: Charity;
  participationSummary: {
    drawsEntered: number;
    upcomingDraws: number;
  };
  winningsOverview: {
    totalWon: number;
    totalPaid: number;
    pendingPayments: number;
  };
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface DemoResponse {
  message: string;
}

export interface ApiErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}
