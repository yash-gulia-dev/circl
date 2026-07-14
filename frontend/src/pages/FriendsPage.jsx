import { Link } from "react-router-dom";
import { UserPlus, Users } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { friendsService } from "../services/friendsService";
import FriendRow from "../components/friends/FriendRow";
import FriendRequestRow from "../components/friends/FriendRequestRow";
import Panel from "../components/ui/Panel";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function FriendsPage() {
  const { data: friends, status, refetch } = useFetch(() => friendsService.getFriends(), []);
  const { data: requests, status: requestsStatus, refetch: refetchRequests } = useFetch(
    () => friendsService.getIncomingRequests(),
    []
  );

  async function handleAccept(id) {
    await friendsService.acceptFriendRequest(id);
    refetchRequests();
    refetch();
  }
  async function handleDecline(id) {
    await friendsService.declineFriendRequest(id);
    refetchRequests();
  }
  async function handleRemove(id) {
    await friendsService.removeFriend(id);
    refetch();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Friends</h1>
          <p className="mt-1 text-sm text-ink-400">
            {friends?.length ?? 0} friends across your circles.
          </p>
        </div>
        <Button as={Link} to="/friends/find" size="sm">
          <UserPlus size={16} />
          Find Friends
        </Button>
      </div>

      {requestsStatus === "success" && requests.length > 0 && (
        <Panel title="Friend Requests">
          <div className="mt-3 space-y-3">
            {requests.map((r) => (
              <FriendRequestRow
                key={r.id}
                request={r}
                onAccept={handleAccept}
                onDecline={handleDecline}
              />
            ))}
          </div>
        </Panel>
      )}

      <Panel title="Your Friends">
        {status === "loading" && (
          <div className="mt-3 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        )}
        {status === "success" && friends.length === 0 && (
          <EmptyState
            icon={Users}
            title="No friends yet"
            description="Find friends to invite them into your circles."
            action={
              <Button as={Link} to="/friends/find" size="sm" className="mt-2">
                Find Friends
              </Button>
            }
          />
        )}
        {status === "success" && friends.length > 0 && (
          <div className="mt-3 space-y-3">
            {friends.map((friend) => (
              <FriendRow key={friend.id} friend={friend} onRemove={handleRemove} />
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
