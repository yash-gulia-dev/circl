import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-base-950 px-6 text-center">
      <p className="font-display text-6xl font-bold text-gradient">404</p>
      <h1 className="mt-3 text-xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-400">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Button as={Link} to="/" size="md" className="mt-6">
        Back to Home
      </Button>
    </div>
  );
}
