import { RequestHandler } from "express";
import { Subscription, SubscriptionResponse } from "@shared/api";

/**
 * Mock subscriptions storage
 */
const mockSubscriptions: Map<string, Subscription> = new Map();

/**
 * Initialize demo subscription
 */
export function initDemoSubscription() {
  const demoUserId = "demo-user-001";
  mockSubscriptions.set(demoUserId, {
    id: `sub-${demoUserId}`,
    userId: demoUserId,
    plan: "monthly",
    status: "active",
    amount: 29,
    stripeSubscriptionId: "sub_demo_123",
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export const handleGetSubscription: RequestHandler<unknown, SubscriptionResponse> = (req, res) => {
  const userId = (req as any).userId || "demo-user-001";
  const subscription = mockSubscriptions.get(userId);

  if (!subscription) {
    return res.status(404).json({
      error: "Subscription not found",
    } as any);
  }

  const response: SubscriptionResponse = {
    id: subscription.id,
    plan: subscription.plan,
    status: subscription.status,
    amount: subscription.amount,
    renewalDate: subscription.renewalDate,
    cancelledAt: subscription.cancelledAt,
  };

  res.json(response);
};

export const handleCreateSubscription: RequestHandler<
  unknown,
  Subscription,
  { plan: "monthly" | "yearly" }
> = (req, res) => {
  const userId = (req as any).userId || "user-123";
  const { plan } = req.body;

  if (!plan || !["monthly", "yearly"].includes(plan)) {
    return res.status(400).json({
      error: "Invalid plan. Must be 'monthly' or 'yearly'",
    } as any);
  }

  const amount = plan === "monthly" ? 29 : 290;
  const renewalDate = new Date();
  if (plan === "monthly") {
    renewalDate.setMonth(renewalDate.getMonth() + 1);
  } else {
    renewalDate.setFullYear(renewalDate.getFullYear() + 1);
  }

  const subscription: Subscription = {
    id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    plan,
    status: "active",
    amount,
    startDate: new Date().toISOString(),
    renewalDate: renewalDate.toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockSubscriptions.set(userId, subscription);

  res.status(201).json(subscription);
};

export const handleCancelSubscription: RequestHandler = (req, res) => {
  const userId = (req as any).userId || "user-123";
  const subscription = mockSubscriptions.get(userId);

  if (!subscription) {
    return res.status(404).json({
      error: "Subscription not found",
    });
  }

  subscription.status = "cancelled";
  subscription.cancelledAt = new Date().toISOString();
  subscription.updatedAt = new Date().toISOString();

  mockSubscriptions.set(userId, subscription);

  const response: SubscriptionResponse = {
    id: subscription.id,
    plan: subscription.plan,
    status: subscription.status,
    amount: subscription.amount,
    renewalDate: subscription.renewalDate,
    cancelledAt: subscription.cancelledAt,
  };

  res.json(response);
};
