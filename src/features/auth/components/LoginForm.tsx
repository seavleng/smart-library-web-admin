"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Mail, Lock, Eye, EyeOff } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const DEMO_EMAIL = "admin@smartlibrary.com";
const DEMO_PASSWORD = "Admin@123";

export function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      email.trim().toLowerCase() !== DEMO_EMAIL ||
      password !== DEMO_PASSWORD
    ) {
      setIsError(true);
      setMessage("Invalid email or password. Please try again.");
      return;
    }

    const storage = rememberMe ? localStorage : sessionStorage;

    if (rememberMe) {
      sessionStorage.removeItem("smart-library-demo-auth");
    } else {
      localStorage.removeItem("smart-library-demo-auth");
    }

    storage.setItem("smart-library-demo-auth", "true");

    router.replace("/dashboard");
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[#E8E5D9] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9FAE77] text-white">
          <BookOpen size={28} />
        </div>
        <h1 className="text-2xl font-bold text-[#5B4632]">Smart Library</h1>
        <p className="mt-2 text-sm text-[#817B6F]">Admin Dashboard</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#3D382F]">Welcome back</h2>
        <p className="mt-1 text-sm text-[#817B6F]">
          Sign in to manage your library system.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your admin email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          leftIcon={<Mail size={18} />}
          autoComplete="username"
          required
        />

        <Input
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          leftIcon={<Lock size={18} />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-[#817B6F] hover:text-[#5B4632]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          autoComplete="current-password"
          required
        />

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#5B4632]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="h-4 w-4 accent-[#9FAE77]"
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={() => {
              setIsError(false);
              setMessage(
                "Password reset will be available after backend integration."
              );
            }}
            className="text-sm font-medium text-[#7D8D5B] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {message && (
          <div
            role="status"
            className={`rounded-lg border p-3 text-sm ${
              isError
                ? "border-[#C66B60] bg-red-50 text-[#C66B60]"
                : "border-[#D6D2B0] bg-[#F8F7F1] text-[#5B4632]"
            }`}
          >
            {message}
          </div>
        )}

        <Button type="submit" size="lg" className="w-full">
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[#A6A092]">
        Smart Library Management System
      </p>
    </div>
  );
}
