import { useState } from "react";

function Login() {
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const response = await fetch("http://localhost:5000/login");
    const data = await response.json();

    setMessage(data.message);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="bg-white/5 border border-white/10 p-10 rounded-3xl w-full max-w-md backdrop-blur-lg">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Login
        </h1>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-black/40 border border-white/10"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-black/40 border border-white/10"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 p-4 rounded-xl font-bold"
          >
            Sign In
          </button>

          {message && (
            <p className="text-green-400 text-center mt-4">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;