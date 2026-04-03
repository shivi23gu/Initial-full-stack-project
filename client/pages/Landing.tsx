import { Link } from "react-router-dom";
import { ArrowRight, Zap, Heart, Trophy, Users } from "lucide-react";

export default function Landing() {
  const charities = [
    {
      id: "1",
      name: "Clean Water Initiative",
      description: "Bringing clean water to communities in need across Africa and Asia.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "2",
      name: "Global Education Fund",
      description: "Providing educational resources and scholarships to underprivileged youth.",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "3",
      name: "Wildlife Protection Network",
      description: "Supporting endangered species conservation and habitat restoration.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-bold text-2xl text-primary">
              GolfGive
            </Link>
            <div className="flex gap-4 items-center">
              <Link
                to="/login"
                className="text-sm font-medium text-gray-700 hover:text-primary transition"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Play Golf. Win Prizes. Change Lives.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Score your golf performance, enter monthly draws, and support the causes you care
            about. Every subscription powers real charitable impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition flex items-center justify-center gap-2 group"
            >
              Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <a
              href="#how-it-works"
              className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/5 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <Users className="w-12 h-12 text-primary" />,
                title: "Join",
                description: "Subscribe monthly or yearly and choose your charity",
              },
              {
                icon: <Zap className="w-12 h-12 text-secondary" />,
                title: "Track Scores",
                description: "Enter your latest 5 golf scores in Stableford format",
              },
              {
                icon: <Trophy className="w-12 h-12 text-primary" />,
                title: "Win Draws",
                description: "Monthly prize draws based on your score performance",
              },
              {
                icon: <Heart className="w-12 h-12 text-secondary" />,
                title: "Give Impact",
                description: "A portion of your subscription goes to your chosen charity",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Draw Mechanics */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Winning Pools</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "5-Number Match",
                pool: "40%",
                description: "Jackpot rolls over monthly. Could be life-changing.",
                highlight: true,
              },
              {
                title: "4-Number Match",
                pool: "35%",
                description: "Strong secondary prize pool with solid payouts.",
                highlight: false,
              },
              {
                title: "3-Number Match",
                pool: "25%",
                description: "Monthly winners with guaranteed prizes.",
                highlight: false,
              },
            ].map((pool, index) => (
              <div
                key={index}
                className={`rounded-xl p-8 ${
                  pool.highlight
                    ? "bg-gradient-to-br from-primary to-primary/80 text-white shadow-xl"
                    : "bg-gray-100 text-gray-900"
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{pool.title}</h3>
                <div className="text-4xl font-bold mb-4">{pool.pool}</div>
                <p className={pool.highlight ? "text-white/90" : "text-gray-600"}>
                  {pool.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Charities */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Charities We Support
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Choose a charity at signup. 100% of your chosen contribution supports their mission.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {charities.map((charity) => (
              <div
                key={charity.id}
                className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition"
              >
                <div className={`h-32 bg-gradient-to-br ${charity.color}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{charity.name}</h3>
                  <p className="text-gray-600 text-sm">{charity.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/signup"
              className="bg-secondary text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary/90 transition"
            >
              Explore All Charities
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Subscription Plans
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                name: "Monthly",
                price: "$29",
                period: "per month",
                features: [
                  "Track golf scores",
                  "Monthly prize draws",
                  "Charity contribution (10% minimum)",
                  "Winner verification",
                  "Dashboard access",
                ],
              },
              {
                name: "Yearly",
                price: "$290",
                period: "per year",
                features: [
                  "Track golf scores",
                  "Monthly prize draws",
                  "Charity contribution (10% minimum)",
                  "Winner verification",
                  "Dashboard access",
                  "Save $58/year",
                ],
                popular: true,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`rounded-xl p-8 ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary to-primary/80 text-white shadow-xl scale-105"
                    : "bg-gray-100 text-gray-900 border-2 border-gray-200"
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.popular ? "text-white/80" : "text-gray-600"}>
                    {" "}
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full ${
                          plan.popular ? "bg-white/30" : "bg-primary/20"
                        } flex items-center justify-center`}
                      >
                        ✓
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-center transition ${
                    plan.popular
                      ? "bg-white text-primary hover:bg-gray-100"
                      : "bg-primary text-white hover:bg-primary/90"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join golfers worldwide who are winning prizes and supporting the causes they care about.
          </p>
          <Link
            to="/signup"
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition inline-flex items-center gap-2 group"
          >
            Join GolfGive <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">GolfGive</h4>
            <p className="text-sm">Golf. Charity. Community.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2024 GolfGive. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
