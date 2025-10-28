import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const StudentSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role: "student" }),
      });

      // 🧩 FIXED JSON parse issue (safe parsing)
      let data;
      try {
        data = await res.json();
      } catch {
        const text = await res.text(); // fallback if backend not sending JSON
        console.error("Non-JSON response:", text);
        throw new Error("Server returned invalid response");
      }

      if (!res.ok) {
        throw new Error(data.message || "Signup failed");
      }

      toast({
        title: "Signup Successful",
        description: "Please login now.",
      });
      navigate("/student-login");
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-primary/5 to-accent/5">
      <div className="w-full max-w-md">
        <Link
          to="/student-login"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Login
        </Link>

        <Card className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center mb-2">Student Signup</h1>
          <p className="text-center text-muted-foreground mb-6">
            Create your account to access lab materials
          </p>

          <form onSubmit={handleSignup} className="space-y-4">
            <InputField
              label="Full Name"
              value={formData.name}
              onChange={(v) => setFormData({ ...formData, name: v })}
            />
            <InputField
              label="Roll Number"
              value={formData.rollNo}
              onChange={(v) => setFormData({ ...formData, rollNo: v })}
            />
            <InputField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(v) => setFormData({ ...formData, email: v })}
            />
            <InputField
              label="Password"
              type="password"
              value={formData.password}
              onChange={(v) => setFormData({ ...formData, password: v })}
            />
            <InputField
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={(v) =>
                setFormData({ ...formData, confirmPassword: v })
              }
            />

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent"
            >
              Create Account
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

// 🔹 Reusable Input Field Component
const InputField = ({
  label,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <div className="space-y-2">
    <Label>{label}</Label>
    <Input
      type={type}
      placeholder={`Enter your ${label.toLowerCase()}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
    />
  </div>
);

export default StudentSignup;
