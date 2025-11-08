"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { Signup_User, Login_User } from "@/lib/auth";

export default function AuthForm() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    remember: false,
  });

  // Validation
  const isValidLogin =
    formData.email.includes("@") && formData.password.length >= 6;
  const isValidSignup =
    formData.fullName.trim().length > 2 &&
    formData.email.includes("@") &&
    formData.password.length >= 6 &&
    formData.password === formData.confirmPassword;

  // Handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Login
  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isValidLogin) return;
    setError(null);
    setLoading("loading");
    try {
      const data = await Login_User({
        email: formData.email,
        password: formData.password,
      });
      const token = data.token;
      if (token) {
        localStorage.setItem("token", token);
        router.push("/dashboard");
      }
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } }; message?: string };
      setError(
        e.response?.data?.message ?? e.message ?? String(err) ?? "Login failed, check credentials"
      );
    } finally {
      setLoading(null);
    }
  };

  // Signup
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidSignup) return;
    setError(null);
    setLoading("loading");
    try {
      const data = await Signup_User({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      });
      const token = data.token;
      if (token) {
        localStorage.setItem("token", token);
        router.push("/dashboard");
      }
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } }; message?: string };
      setError(
        e.response?.data?.message ?? e.message ?? String(err) ?? "Signup failed, check credentials"
      );
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="grid w-full grid-cols-1 md:grid-cols-2 rounded-2xl bg-white overflow-hidden ">
      {/* <div className="flex items-center justify-center w-full rounded-2xl bg-white overflow-hidden"> */}
        {/* Illustration */}
        <div className="hidden md:flex">
          <Image
            src="/assets/vector.jpg"
            alt="Auth Illustration"
            className="w-full h-[600px] bg-cover   rounded-lg "
            height={600}
            width={100}
          />
        </div>

        {/* Form */}
        <div className="p-6 w-lg h-auto shadow-lg ml-24 my-8 rounded-xl mr-8">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">
            {isLogin ? "Welcome Back" : "Sign Up"}
          </h2>
          <p className="mb-6 text-center font-medium text-gray-500">
            {isLogin ? "Sign In to your account" : "Create a new account"}
          </p>

          <form onSubmit={isLogin ? handleLogin : handleSignup}>
            {/* Full name */}
            {!isLogin && (
              <div className="mb-2">
                <label className="mb-2 block text-sm font-semibold text-gray-600">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-gray-300 p-3 pl-10 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                </div>
                {formData.fullName && formData.fullName.trim().length <= 2 && (
                  <p className="text-red-500 text-xs mt-1">
                    Name must be at least 3 characters
                  </p>
                )}
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-600">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 p-3 pl-10 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-400 outline-none"
                />
              </div>
              {formData.email && !formData.email.includes("@") && (
                <p className="text-red-500 text-xs mt-1">Enter a valid email</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-600">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-gray-300 p-3 pl-10 pr-10 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-400 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {formData.password && formData.password.length < 6 && (
                <p className="text-red-500 text-xs mt-1">
                  Password must be at least 6 characters
                </p>
              )}
            </div>

            {/* Confirm Password */}
            {!isLogin && (
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-gray-600">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full rounded-lg border border-gray-300 p-3 pl-10 pr-10 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-400 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
                {formData.confirmPassword &&
                  formData.confirmPassword !== formData.password && (
                    <p className="text-red-500 text-xs mt-1">
                      Passwords do not match
                    </p>
                  )}
              </div>
            )}

            {/* Remember me */}
            {isLogin && (
              <div className="mb-3 flex items-center justify-end gap-1">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="h-3 w-3 rounded-full border-gray-200 text-purple-500 focus:ring-purple-400"
                />
                <label className="text-sm text-gray-600">Remember me</label>
              </div>
            )}

            {/* Global error */}
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLogin ? !isValidLogin : !isValidSignup}
              className={`w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 text-white font-medium shadow-md transition ${
                (isLogin ? !isValidLogin : !isValidSignup) &&
                "opacity-50 cursor-not-allowed"
              }`}
            >
              {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-3 flex items-center">
            <hr className="flex-1 border-gray-300" />
            <span className="mx-3 text-gray-400 text-sm">OR</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          {/* Google */}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
            onClick={() =>
              (window.location.href = "http://localhost:5000/api/auth/google")
            }
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Continue with Google
          </button>

          {/* Switch form */}
          <p className="mt-6 text-center text-sm text-gray-600">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <span
              onClick={() => setIsLogin(!isLogin)}
              className="cursor-pointer text-[1rem] text-purple-500 hover:underline"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
