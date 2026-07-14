import { Link } from "react-router-dom";

export default function Panel({ title, viewAllHref, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-base-700 bg-base-900 p-5 ${className}`}>
      {(title || viewAllHref) && (
        <div className="mb-1 flex items-center justify-between">
          {title && (
            <h2 className="font-display text-base font-semibold text-white">{title}</h2>
          )}
          {viewAllHref && (
            <Link
              to={viewAllHref}
              className="text-sm font-medium text-circl-coral hover:text-circl-orange"
            >
              View all
            </Link>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
