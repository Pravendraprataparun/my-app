
"use client";
import { useState, FormEvent } from "react";

interface ForgotPasswordProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onSubmit?: (email: string) => Promise<void> | void;
}

export default function ForgotPassword({
  title = "Forgot Password?",
  description = "Enter your email address and we'll send you a reset link.",
  buttonText = "Send Reset Link",
  onSubmit,

}: ForgotPasswordProps) {

  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    try {
      setLoading(true);
      setMessage("");

      if (onSubmit) {
        await onSubmit(email);
      } else {
        setMessage("Reset link request submitted!");
      }

    } catch (error) {
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {title}
      </h2>

      <p className="text-gray-500 text-sm mb-6">
        {description}
      </p>

      <form onSubmit={handleSubmit}>

        <label className="block text-s font-semibold text-gray-900 mb-2 text-[14px]">
           Email Address
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-1 mb-5 text-black  text-[12px] font-bold"
        />

        {message && (
          <p className="text-green-600 text-sm mb-4">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Please wait..." : buttonText}
        </button>
       <div>
         <a href="/"
        className="block text-center mt-4 text-blue-600 font-bold hover:underline text-[14px]" > ← Back to Login Page </a>
       </div>
      </form>
    </div>
  );
}
