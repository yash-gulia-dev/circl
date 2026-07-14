import { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { friendsService } from "../services/friendsService";
import SearchResultRow from "../components/friends/SearchResultRow";
import Input from "../components/ui/Input";
import EmptyState from "../components/ui/EmptyState";

export default function FindFriendsPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);

  async function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    if (value.trim().length < 2) {
      setResults(null);
      return;
    }
    setSearching(true);
    const found = await friendsService.searchUsers(value.trim());
    setResults(found);
    setSearching(false);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/friends" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-white">
        <ArrowLeft size={16} />
        Back to Friends
      </Link>

      <h1 className="font-display text-2xl font-bold text-white">Find Friends</h1>
      <p className="mt-1 text-sm text-ink-400">Search by name to send a friend request.</p>

      <div className="relative mt-5">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
        <Input
          value={query}
          onChange={handleChange}
          placeholder="Search by name..."
          className="pl-9"
        />
      </div>

      <div className="mt-5 space-y-3">
        {searching && <p className="text-sm text-ink-500">Searching...</p>}

        {!searching && results && results.length === 0 && (
          <EmptyState title="No one found" description="Try a different name." />
        )}

        {!searching &&
          results?.map((user) => (
            <SearchResultRow
              key={user.id}
              user={user}
              onSendRequest={(userId) => friendsService.sendFriendRequest(userId)}
            />
          ))}
      </div>
    </div>
  );
}
