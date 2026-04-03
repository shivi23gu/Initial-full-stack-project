import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Heart, ArrowRight, Loader2 } from "lucide-react";

const CHARITIES = [
  {
    id: "charity-001",
    name: "Clean Water Initiative",
    description: "Bringing clean water to communities in need across Africa and Asia.",
    icon: "💧",
  },
  {
    id: "charity-002",
    name: "Global Education Fund",
    description: "Providing educational resources and scholarships to underprivileged youth.",
    icon: "📚",
  },
  {
    id: "charity-003",
    name: "Ocean Conservation League",
    description: "Protecting marine ecosystems and reducing plastic pollution.",
    icon: "🌊",
  },
  {
    id: "charity-004",
    name: "Wildlife Protection Network",
    description: "Supporting endangered species conservation and habitat restoration.",
    icon: "🦁",
  },
  {
    id: "charity-005",
    name: "Healthcare for All",
    description: "Building healthcare infrastructure in underserved regions worldwide.",
    icon: "🏥",
  },
];

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"account" | "charity" | "plan">("account");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    charityId: "",
    charityContributionPercent: 10,
    plan: "monthly" as "monthly" | "yearly",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateStep = () => {
    if (step === "account") {
      if (!formData.email || !formData.password || !formData.firstName || !formData.lastName) {
        setError("Please fill in all fields");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return false;
      }
      if (formData.password.length < 8) {
        setError("Password must be at least 8 characters");
        return false;
      }
      return true;
    }

    if (step === "charity") {
      if (!formData.charityId) {
        setError("Please select a charity");
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    setError("");
    if (!validateStep()) return;

    if (step === "account") {
      setStep("charity");
    } else if (step === "charity") {
      setStep("plan");
    }
  };

  const handlePrev = () => {
    setError("");
    if (step === "charity") {
      setStep("account");
    } else if (step === "plan") {
      setStep("charity");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          charityId: formData.charityId,
          charityContributionPercent: formData.charityContributionPercent,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Signup failed");
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-bold text-2xl text-primary">
              GolfGive
            </Link>
            <Link
              to="/login"
              className="text-sm font-medium text-gray-700 hover:text-primary transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {(["account", "charity", "plan"] as const).map((s, i) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step === s
                      ? "bg-primary text-white"
                      : ["account", "charity"].includes(s) && step === "plan"
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {i + 1}
                </div>
                {i < 2 && (
                  <div
                    className={`w-12 h-1 mx-2 ${
                      ["account", "charity"].includes(s) && step === "plan"
                        ? "bg-primary"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm font-medium">
            <span className={step === "account" ? "text-primary" : "text-gray-600"}>Account</span>
            <span className={step === "charity" ? "text-primary" : "text-gray-600"}>Charity</span>
            <span className={step === "plan" ? "text-primary" : "text-gray-600"}>Plan</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Account Step */}
          {step === "account" && (
            <div className="bg-white rounded-xl p-8 space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">Create Your Account</h1>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
              >
                Continue to Charity <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Charity Step */}
          {step === "charity" && (
            <div className="bg-white rounded-xl p-8 space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">Choose Your Charity</h1>
              <p className="text-gray-600">
                Select a charity to support. At least 10% of your subscription will go directly to
                your chosen cause.
              </p>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="space-y-3">
                {CHARITIES.map((charity) => (
                  <button
                    key={charity.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, charityId: charity.id }))}
                    className={`w-full text-left p-4 rounded-lg border-2 transition ${
                      formData.charityId === charity.id
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{charity.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{charity.name}</h3>
                        <p className="text-sm text-gray-600">{charity.description}</p>
                      </div>
                      {formData.charityId === charity.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                          ✓
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contribution Percentage (Minimum 10%)
                </label>
                <input
                  type="number"
                  name="charityContributionPercent"
                  value={formData.charityContributionPercent}
                  onChange={handleInputChange}
                  min="10"
                  max="100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-2">
                  You can choose to increase your contribution up to 100%
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary/5 transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
                >
                  Choose Plan <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Plan Step */}
          {step === "plan" && (
            <div className="bg-white rounded-xl p-8 space-y-6">
              <h1 className="text-3xl font-bold text-gray-900">Select Your Plan</h1>
              <p className="text-gray-600">Choose the subscription plan that works best for you.</p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    id: "monthly",
                    name: "Monthly",
                    price: "$29",
                    description: "per month",
                  },
                  {
                    id: "yearly",
                    name: "Yearly",
                    price: "$290",
                    description: "per year (Save $58)",
                  },
                ].map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        plan: plan.id as "monthly" | "yearly",
                      }))
                    }
                    className={`p-6 rounded-lg border-2 transition ${
                      formData.plan === plan.id
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-primary mb-2">{plan.price}</div>
                    <p className="text-sm text-gray-600">{plan.description}</p>
                  </button>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Heart className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900 mb-1">Charitable Impact</p>
                    <p className="text-sm text-blue-800">
                      {formData.charityContributionPercent}% of your {formData.plan === "monthly" ? "$29 monthly" : "$290 yearly"}{" "}
                      subscription goes directly to{" "}
                      {CHARITIES.find((c) => c.id === formData.charityId)?.name || "your chosen charity"}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary/5 transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Creating...
                    </>
                  ) : (
                    <>
                      Join GolfGive <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
