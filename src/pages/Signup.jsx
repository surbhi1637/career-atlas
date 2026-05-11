import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [matches, setMatches] = useState([]);

  const handleSubmit = async () => {
    const response = await fetch("http://localhost:5000/match", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        skills: skills.split(","),
      }),
    });

    const data = await response.json();

    setMatches(data.matches);
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-2xl mx-auto bg-white/5 p-10 rounded-3xl border border-white/10">

        <h1 className="text-5xl font-bold mb-8 text-center">
          Career Signup 🚀
        </h1>

        <div className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-xl bg-black/40 border border-white/10"
          />

          <textarea
            placeholder="Enter your skills separated by commas (Python, AI, SQL)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full p-4 rounded-xl bg-black/40 border border-white/10 h-40"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 p-4 rounded-xl font-bold text-lg"
          >
            Find Career Matches
          </button>

        </div>

        {matches.length > 0 && (
          <div className="mt-10">

            <h2 className="text-3xl font-bold mb-6">
              Recommended Careers
            </h2>

            <div className="space-y-4">

              {matches.map((career, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 p-5 rounded-2xl"
                >
                  <h3 className="text-2xl font-bold">
                    {career.name}
                  </h3>

                  <p className="text-cyan-400 mt-2">
                    Match Score: {career.match}
                  </p>
                </div>
              ))}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Signup;