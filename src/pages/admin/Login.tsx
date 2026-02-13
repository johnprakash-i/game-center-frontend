import { useState } from "react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import AuthLayout from "../../components/layout/AuthLayout";
import axios from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { Gamepad2, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post("/admin/login", form);
      login(res.data.data.token);
      toast.success("Welcome Admin 🎮");
      navigate("/admin/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <Card>
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl">
              <Gamepad2 className="text-white" size={32} />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-900">Game Center Admin</h2>
              <p className="text-sm text-slate-600 mt-1 font-semibold">Secure Admin Portal</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Email Address</label>
              <Input
                placeholder="admin@gamecenter.com"
                type="email"
                required
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Password</label>
              <Input
                placeholder="Enter your password"
                type="password"
                required
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            
            <div className="pt-2">
              <Button loading={loading}>
                <Shield size={18} />
                Sign In to Dashboard
              </Button>
            </div>
          </form>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border-2 border-slate-100">
            <p className="text-xs font-semibold text-slate-600 text-center">
              🔒 Protected admin access only
            </p>
          </div>
        </Card>
      </div>
    </AuthLayout>
  );
}