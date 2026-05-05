import React, { useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/contexts/AppContext";
import { Home, Lock, User, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const { login } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      await login(username, password);
      toast.success("Welcome back!");
    } catch (error) {
      toast.error("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px] bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 border border-[#F0E6D6]"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-orange-primary flex items-center justify-center mb-4">
            <Home className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#222222]">CAPUMS</h1>
          <p className="text-[#777777] text-sm mt-1">Lost & Found Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-[#222222] mb-1.5 block">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., student"
                className="w-full pl-10 pr-4 py-3 bg-[#F9F9F9] border border-[#E0D5C7] rounded-xl text-sm focus:outline-none focus:border-orange-primary focus:ring-4 focus:ring-orange-primary/10 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-[#222222] mb-1.5 block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#F9F9F9] border border-[#E0D5C7] rounded-xl text-sm focus:outline-none focus:border-orange-primary focus:ring-4 focus:ring-orange-primary/10 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-orange-primary hover:bg-orange-hover text-white font-bold rounded-xl shadow-lg shadow-orange-primary/20 transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-4"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#F0E6D6] text-center">
          <p className="text-[12px] text-[#999999] leading-relaxed">
            Demo Credentials:<br />
            <span className="font-medium text-[#777777]">admin / admin123</span> (Admin Role)<br />
            <span className="font-medium text-[#777777]">student / student123</span> (Student Role)
          </p>
        </div>
      </motion.div>
    </div>
  );
}
