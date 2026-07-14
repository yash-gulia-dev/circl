import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { authService } from "../services/authService";
import AuthCard from "../components/auth/AuthCard";
import Field from "../components/ui/Field";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { user, loading, setUser } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await authService.signup(form);

localStorage.setItem(
  "circl_token",
  response.token
);

navigate("/dashboard");
    } catch {
      setError("Couldn't create your account. Try again.");
      setSubmitting(false);
    }
    
  }
  if (loading) {
    return <p>Loading...</p>;
}

if (user) {
    return <Navigate to="/dashboard" replace />;
}


  return (
    <AuthCard
      title="Create your account"
      subtitle="Start building your circles."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-circl-coral hover:text-circl-orange">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name">
          <Input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email">
          <Input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Password" hint="At least 8 characters.">
          <Input
            type="password"
            required
            minLength={8}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
        </Field>
        {error && <p className="text-xs text-circl-coral">{error}</p>}
        <Button type="submit" size="md" className="w-full" disabled={submitting}>
          {submitting ? "Creating account..." : "Get Started"}
        </Button>
      </form>
    </AuthCard>
  );
}
