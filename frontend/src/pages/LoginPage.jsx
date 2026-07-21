import { useState } from "react";
import { Link, useNavigate , Navigate} from "react-router-dom";
import { authService } from "../services/authService";
import AuthCard from "../components/auth/AuthCard";
import Field from "../components/ui/Field";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";

import { socket } from "../socket";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { user, loading, setUser } = useAuth();
  

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
const response = await authService.login(form);

console.log(response);

localStorage.setItem(
  "circl_token",
  response.token
);

setUser(response.user);

navigate("/dashboard");
    } catch (err) {
    console.error(err);
    setError(err.message);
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
      title="Welcome back"
      subtitle="Log in to your circles."
      footer={
        <>
          New to Circl?{" "}
          <Link to="/signup" className="font-medium text-circl-coral hover:text-circl-orange">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email">
          <Input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Password">
          <Input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
        </Field>
        {error && <p className="text-xs text-circl-coral">{error}</p>}
        <Button type="submit" size="md" className="w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Log In"}
        </Button>
      </form>
    </AuthCard>
  );
}
