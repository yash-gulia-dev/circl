import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { circlesService } from "../services/circlesService";
import { chatService } from "../services/chatService";
import { currentUser } from "../lib/fixtures";
import MessageBubble from "../components/chat/MessageBubble";
import ChatComposer from "../components/chat/ChatComposer";
import TypingIndicator from "../components/chat/TypingIndicator";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";
import { MessageCircle } from "lucide-react";

import { socket } from "../socket";

export default function ChatPage() {
  const { circleId } = useParams();
  const { data: circle } = useFetch(() => circlesService.getCircleById(circleId), [circleId]);
  const { data: initialMessages, status } = useFetch(
    () => chatService.getMessages(circleId),
    [circleId]
  );

  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const bottomRef = useRef(null);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    if (initialMessages) setMessages(initialMessages);
  }, [initialMessages]);

useEffect(() => {
  if (!circleId) return;

  socket.auth = {
    token: localStorage.getItem("circl_token"),
  };

  if (!socket.connected) {
    socket.connect();
  }

  socket.emit("join-circle", circleId);

  return () => {
    socket.emit("leave-circle", circleId);
    socket.disconnect();
  };
}, [circleId]);

useEffect(() => {
  function handleNewMessage(message) {
    if (message.circleId !== circleId) return;

    setMessages((prev) => [...prev, message]);
  }

  socket.on("new-message", handleNewMessage);

  return () => {
    socket.off("new-message", handleNewMessage);
  };
}, [circleId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  useEffect(() => () => timeoutsRef.current.forEach(clearTimeout), []);

  async function handleSend({ content }) {
  setSending(true);

  try {
    await chatService.sendMessage(circleId, { content });
  } finally {
    setSending(false);
  }
}

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-3xl flex-col overflow-hidden rounded-2xl border border-base-700 bg-base-900">
      <div className="flex items-center gap-3 border-b border-base-700 px-5 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-base-800 text-lg">
          {circle?.emoji}
        </span>
        <div>
          <p className="font-semibold text-white">{circle?.name}</p>
          <p className="text-xs text-ink-500">{circle?.memberCount ?? circle?.members?.length ?? 0} members</p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {status === "loading" &&
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className={`h-12 ${i % 2 ? "ml-auto w-1/2" : "w-2/3"}`} />
          ))}

        {status === "success" && messages.length === 0 && (
          <EmptyState
            icon={MessageCircle}
            title="No messages yet"
            description="Say hello to kick off the conversation."
          />
        )}

        {status === "success" &&
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={message.sender.id === currentUser.id}
            />
          ))}

        {typingUser && <TypingIndicator name={typingUser.name} />}
        <div ref={bottomRef} />
      </div>

      <ChatComposer onSend={handleSend} sending={sending} />
    </div>
  );
}
