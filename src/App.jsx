import { useState } from "react";

function App() {

  const [skills, setSkills] = useState("");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCareerMatch = async () => {

    if (!skills.trim()) return;

    setLoading(true);

    try {

      const response = await fetch("http://localhost:5000/match", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: "User",
          skills: skills.split(","),
        }),

      });

      const data = await response.json();

      setMatches(data.matches);

    } catch (error) {

      console.error("Error:", error);

    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}

      <nav className="flex justify-between items-center px-10 py-6 border-b border-white/10 backdrop-blur-lg sticky top-0 bg-black/70 z-50">

        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Career Atlas 🚀
        </h1>

        <div className="flex gap-8 text-lg">

          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#analyze" className="hover:text-cyan-400 transition">
            Analyze
          </a>

          <a href="#results" className="hover:text-cyan-400 transition">
            Results
          </a>

        </div>

      </nav>

      {/* HERO SECTION */}

      <section className="text-center py-28 px-6">

        <h1 className="text-7xl font-black leading-tight">

          Discover Your Perfect
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Career Path
          </span>

        </h1>

        <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto">

          AI-powered career guidance platform that analyzes your skills and recommends the best career opportunities tailored to your strengths.

        </p>

        <a
          href="#analyze"
          className="inline-block mt-10 bg-gradient-to-r from-cyan-500 to-purple-600 px-10 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition"
        >
          Get Started
        </a>

      </section>

      {/* FEATURES SECTION */}

      <section
        id="features"
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-20">

          <h2 className="text-5xl font-bold">
            How Career Atlas Works
          </h2>

          <p className="text-gray-400 mt-6 text-xl">
            Smart career recommendations in three simple steps
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-3xl font-bold mb-4">
              1. Enter Skills
            </h3>

            <p className="text-gray-400">
              Add your technical and professional skills.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-3xl font-bold mb-4">
              2. AI Analysis
            </h3>

            <p className="text-gray-400">
              Our backend algorithm compares your skills with career datasets.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-3xl font-bold mb-4">
              3. Get Matches
            </h3>

            <p className="text-gray-400">
              Receive personalized career recommendations instantly.
            </p>

          </div>

        </div>

      </section>

      {/* ANALYZE SECTION */}

<section
  id="analyze"
  className="max-w-5xl mx-auto px-6 py-24"
>

  <div className="relative overflow-hidden bg-white/5 border border-white/10 rounded-[40px] p-12 backdrop-blur-xl">

    {/* Glow Effects */}

    <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

    <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

    <div className="relative z-10">

      <h2 className="text-6xl font-black text-center leading-tight">

        Discover Your
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {" "}Career Match
        </span>

      </h2>

      <p className="text-gray-400 text-center text-xl mt-6 max-w-3xl mx-auto">

        Enter your technical and professional skills and let Career Atlas analyze the best career opportunities for you.

      </p>

      {/* INPUT */}

      <div className="mt-14">

        <textarea
          placeholder="Example: Python, AI, SQL, React..."
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full h-44 p-6 rounded-3xl bg-black/40 border border-white/10 text-lg focus:outline-none focus:border-cyan-400 transition"
        />

        <button
          onClick={handleCareerMatch}
          className="w-full mt-8 bg-gradient-to-r from-cyan-500 to-purple-600 p-5 rounded-3xl text-2xl font-bold hover:scale-[1.02] transition duration-300 shadow-2xl"
        >

          {loading ? "Analyzing Skills..." : "Find Career Matches"}

        </button>

      </div>

    </div>

  </div>

</section>

{/* RESULTS SECTION */}

<section
  id="results"
  className="max-w-6xl mx-auto px-6 py-24"
>

  {matches.length > 0 ? (

    <div>

      <h2 className="text-6xl font-black text-center mb-20">

        Recommended
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {" "}Careers
        </span>

      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {matches.map((career, index) => (

          <div
            key={index}
            className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-[35px] p-8 hover:scale-105 transition duration-300 backdrop-blur-xl"
          >

            {/* Glow */}

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">

              <div className="flex justify-between items-center">

                <h3 className="text-3xl font-black">
                  {career.name}
                </h3>

                <span className="text-cyan-400 text-2xl font-bold">
                  {career.match}
                </span>

              </div>

              <p className="text-gray-400 mt-5 leading-relaxed">

                {career.description}

              </p>

              {/* SKILLS */}

              <div className="flex flex-wrap gap-3 mt-8">

                {career.matchedSkills &&
                  career.matchedSkills.map((skill, i) => (

                    <span
                      key={i}
                      className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm font-semibold"
                    >
                      {skill}
                    </span>

                  ))}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  ) : (

    <div className="text-center py-20">

      <h3 className="text-4xl font-bold text-gray-300">
        No Career Analysis Yet
      </h3>

      <p className="text-gray-500 text-xl mt-6">
        Enter your skills above to receive personalized career recommendations.
      </p>

    </div>

  )}

</section>
      {/* FOOTER */}

      <footer className="text-center py-10 border-t border-white/10 mt-20">

        <p className="text-gray-500">
          © 2026 Career Atlas • AI-Powered Career Guidance Platform
        </p>

      </footer>

    </div>

  );
}

export default App;
