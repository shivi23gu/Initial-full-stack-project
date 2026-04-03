import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, Plus, TrendingUp, Trophy, Heart, Calendar } from "lucide-react";
import { User } from "@shared/api";

interface GolfScore {
  id: string;
  score: number;
  date: string;
  courseName?: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [scores, setScores] = useState<GolfScore[]>([
    { id: "1", score: 35, date: "2024-03-15", courseName: "Pebble Beach" },
    { id: "2", score: 38, date: "2024-03-08", courseName: "Torrey Pines" },
    { id: "3", score: 32, date: "2024-03-01", courseName: "Cypress Point" },
  ]);
  const [newScore, setNewScore] = useState({
    score: "",
    date: new Date().toISOString().split("T")[0],
    courseName: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage/session
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Simulate user loading
    setUser({
      id: "user-123",
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setLoading(false);
  }, [navigate]);

  const handleAddScore = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newScore.score || !newScore.date) {
      alert("Please fill in all required fields");
      return;
    }

    const score = parseInt(newScore.score);
    if (score < 1 || score > 45) {
      alert("Score must be between 1 and 45 (Stableford format)");
      return;
    }

    const scoreObj: GolfScore = {
      id: `score-${Date.now()}`,
      score,
      date: newScore.date,
      courseName: newScore.courseName || "Unknown Course",
    };

    setScores([scoreObj, ...scores].slice(0, 5));
    setNewScore({
      score: "",
      date: new Date().toISOString().split("T")[0],
      courseName: "",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const avgScore = scores.length > 0 ? (scores.reduce((sum, s) => sum + s.score, 0) / scores.length).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-bold text-2xl text-primary">
              GolfGive
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {user.firstName} {user.lastName}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-gray-600 mt-2">Track your golf scores and manage your account</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: "Subscription Status",
              value: "Active",
              icon: <Calendar className="w-6 h-6 text-primary" />,
              color: "from-blue-50 to-blue-100",
            },
            {
              label: "Latest Score",
              value: scores[0]?.score || "-",
              icon: <TrendingUp className="w-6 h-6 text-secondary" />,
              color: "from-yellow-50 to-yellow-100",
            },
            {
              label: "Average Score",
              value: avgScore,
              icon: <TrendingUp className="w-6 h-6 text-primary" />,
              color: "from-green-50 to-green-100",
            },
            {
              label: "Total Winnings",
              value: "$0",
              icon: <Trophy className="w-6 h-6 text-secondary" />,
              color: "from-purple-50 to-purple-100",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${stat.color} rounded-xl p-6 border border-gray-200`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Score Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Score Entry */}
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Golf Score</h2>
              <form onSubmit={handleAddScore} className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Score</label>
                    <input
                      type="number"
                      value={newScore.score}
                      onChange={(e) => setNewScore((prev) => ({ ...prev, score: e.target.value }))}
                      min="1"
                      max="45"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="35"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Stableford 1-45</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={newScore.date}
                      onChange={(e) => setNewScore((prev) => ({ ...prev, date: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                    <input
                      type="text"
                      value={newScore.courseName}
                      onChange={(e) => setNewScore((prev) => ({ ...prev, courseName: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Course name"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" /> Add Score
                </button>
              </form>
            </div>

            {/* Recent Scores */}
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Latest Scores</h2>
              <div className="space-y-3">
                {scores.length > 0 ? (
                  scores.map((score) => (
                    <div
                      key={score.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">{score.courseName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(score.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{score.score}</p>
                        <p className="text-sm text-gray-600">Stableford</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 text-center py-8">No scores added yet. Add your first score above!</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Charity Selection */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-secondary" />
                <h3 className="text-lg font-bold text-gray-900">Charity Impact</h3>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Selected Charity</p>
                <p className="font-semibold text-gray-900">Clean Water Initiative</p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Contribution</p>
                  <p className="font-bold text-primary">15% of subscription</p>
                </div>
              </div>
              <button className="w-full mt-4 border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/5 transition">
                Change Charity
              </button>
            </div>

            {/* Next Draw */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Next Draw</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Month</p>
                  <p className="font-semibold text-gray-900">April 2024</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-semibold text-primary">Active</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Your Participation</p>
                  <p className="font-semibold text-gray-900">Entered</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-3">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
              <button className="w-full text-left px-4 py-2 text-primary hover:bg-primary/5 rounded-lg transition">
                View Charities →
              </button>
              <button className="w-full text-left px-4 py-2 text-primary hover:bg-primary/5 rounded-lg transition">
                Check Results →
              </button>
              <button className="w-full text-left px-4 py-2 text-primary hover:bg-primary/5 rounded-lg transition">
                Account Settings →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
