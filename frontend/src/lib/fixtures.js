/**
 * Fixture data shaped exactly like the future REST responses.
 * Field names match what Prisma models will likely expose
 * (id, createdAt, avatarUrl, etc.) so mapping to real data later
 * is a rename-free swap.
 */

export const currentUser = {
  id: "u_001",
  name: "Anya Kapoor",
  firstName: "Anya",
  avatarUrl: "https://i.pravatar.cc/150?img=47",
  bio: "",
  birthday: null,
  anniversary: null,
  memberSince: "2024-11-02T00:00:00.000Z",
};

export const dashboardStats = {
  circleCount: 5,
  memoryCount: 42,
  currentStreak: 12,
  upcomingEventCount: 3,
};

export const circles = [
  {
    id: "c_family",
    name: "Family",
    type: "Family",
    emoji: "❤️",
    coverUrl:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
    memberCount: 12,
    streak: 12,
  },
  {
    id: "c_bestfriends",
    name: "Best Friends",
    type: "Friends",
    emoji: "👬",
    coverUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
    memberCount: 8,
    streak: 8,
  },
  {
    id: "c_workteam",
    name: "Work Team",
    type: "Work",
    emoji: "💼",
    coverUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    memberCount: 6,
    streak: 8,
  },
  {
    id: "c_college",
    name: "College Buddies",
    type: "College Friends",
    emoji: "🎓",
    coverUrl:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
    memberCount: 7,
    streak: 5,
  },
  {
    id: "c_roommates",
    name: "Roommates",
    type: "Roommates",
    emoji: "🏠",
    coverUrl:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
    memberCount: 4,
    streak: 1,
  },
];

export const friends = [
  {
    id: "f_rahul",
    name: "Rahul Mehta",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    status: "online",
  },
  {
    id: "f_priya",
    name: "Priya Sharma",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    status: "online",
  },
  {
    id: "f_aman",
    name: "Aman Verma",
    avatarUrl: "https://i.pravatar.cc/150?img=15",
    status: "away",
  },
  {
    id: "f_riya",
    name: "Riya Kapoor",
    avatarUrl: "https://i.pravatar.cc/150?img=45",
    status: "offline",
  },
  {
    id: "f_karan",
    name: "Karan Singh",
    avatarUrl: "https://i.pravatar.cc/150?img=8",
    status: "offline",
  },
];

export const recentActivity = [
  {
    id: "a_1",
    type: "checkin",
    circleId: null,
    actor: { id: "u_001", name: "You", avatarUrl: currentUser.avatarUrl },
    message: "Feeling happy and grateful today!",
    createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: "a_2",
    type: "memory",
    circleId: "c_bestfriends",
    actor: { id: "f_priya", name: "Priya Sharma", avatarUrl: friends[1].avatarUrl },
    message: "Sunset at Manali trip",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=200&auto=format&fit=crop",
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "a_3",
    type: "joined_circle",
    circleId: "c_workteam",
    actor: { id: "f_aman", name: "Aman Verma", avatarUrl: friends[2].avatarUrl },
    message: "Work Team",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "a_4",
    type: "birthday_reminder",
    circleId: null,
    actor: { id: "f_rahul", name: "Rahul Mehta", avatarUrl: friends[0].avatarUrl },
    message: "Wish them in advance",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "a_5",
    type: "event_created",
    circleId: "c_family",
    actor: { id: "f_riya", name: "Riya Kapoor", avatarUrl: friends[3].avatarUrl },
    message: "Movie Night",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1489599162946-4identical?q=80&w=200&auto=format&fit=crop",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const upcomingEvents = [
  {
    id: "e_1",
    title: "Rahul's Birthday",
    type: "birthday",
    date: "2026-05-12",
    relativeLabel: "Tomorrow, 12 May",
    participants: [friends[0]],
  },
  {
    id: "e_2",
    title: "Family Dinner",
    type: "event",
    date: "2026-05-15",
    relativeLabel: "Thursday, 15 May, 7:00 PM",
    participants: [friends[0], friends[1]],
  },
  {
    id: "e_3",
    title: "College Reunion",
    type: "event",
    date: "2026-05-20",
    relativeLabel: "Tuesday, 20 May, 5:00 PM",
    participants: [friends[2], friends[3]],
  },
];

export const notifications = [
  {
    id: "n_1",
    type: "friend_request",
    message: "Karan Singh sent you a friend request",
    read: false,
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
  {
    id: "n_2",
    type: "new_memory",
    message: "Priya Sharma uploaded a new memory in Best Friends",
    read: false,
    createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
  {
    id: "n_3",
    type: "upcoming_birthday",
    message: "Rahul's birthday is tomorrow",
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
];
export const moodOptions = [
  { key: "great", emoji: "🤩", label: "Great" },
  { key: "good", emoji: "😊", label: "Good" },
  { key: "okay", emoji: "😐", label: "Okay" },
  { key: "low", emoji: "😔", label: "Low" },
  { key: "rough", emoji: "😣", label: "Rough" },
];

export const circleTypes = [
  "Family",
  "Friends",
  "Partner",
  "Roommates",
  "College Friends",
  "Work Team",
  "Custom",
];

// Used to pre-select a sensible emoji when a type is chosen on the
// Create Circle form; the user can always override it before creating.
export const circleTypeEmojiSuggestions = {
  Family: "❤️",
  Friends: "👬",
  Partner: "💞",
  Roommates: "🏠",
  "College Friends": "🎓",
  "Work Team": "💼",
  Custom: "💛",
};

export const emojiPickerOptions = [
  "❤️", "👬", "💞", "🏠", "🎓", "💼", "💛", "🔥", "🌟", "🎉",
  "🐶", "🌈", "☕", "🎮", "✈️", "🏡", "👨‍👩‍👧‍👦", "🎂", "📸", "🍕",
];

// Circle detail data keyed by circle id — merges with the summary
// fields already in `circles` above when the circle page loads.
export const circleDetails = {
  c_family: {
    description: "The people who raised me and the ones I'm raising.",
    owner: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
    members: [
      { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl, role: "owner" },
      { id: "f_riya", name: "Riya Kapoor", avatarUrl: friends[3].avatarUrl, role: "member" },
    ],
    upcomingEvent: upcomingEvents[1],
  },
  c_bestfriends: {
    description: "For the friends who feel like chosen family.",
    owner: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
    members: [
      { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl, role: "owner" },
      { id: "f_rahul", name: "Rahul Mehta", avatarUrl: friends[0].avatarUrl, role: "member" },
      { id: "f_priya", name: "Priya Sharma", avatarUrl: friends[1].avatarUrl, role: "member" },
    ],
    upcomingEvent: upcomingEvents[0],
  },
  c_workteam: {
    description: "Standups, launches, and the occasional cake.",
    owner: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
    members: [
      { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl, role: "owner" },
      { id: "f_aman", name: "Aman Verma", avatarUrl: friends[2].avatarUrl, role: "member" },
    ],
    upcomingEvent: null,
  },
  c_college: {
    description: "Late nights, deadlines, and everything after.",
    owner: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
    members: [
      { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl, role: "owner" },
      { id: "f_karan", name: "Karan Singh", avatarUrl: friends[4].avatarUrl, role: "member" },
    ],
    upcomingEvent: upcomingEvents[2],
  },
  c_roommates: {
    description: "Rent, groceries, and general chaos.",
    owner: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
    members: [
      { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl, role: "owner" },
      { id: "f_aman", name: "Aman Verma", avatarUrl: friends[2].avatarUrl, role: "member" },
    ],
    upcomingEvent: null,
  },
};

export const memoriesByCircle = {
  c_bestfriends: [
    {
      id: "m_1",
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
      caption: "Sunset at Manali trip",
      uploader: { id: "f_priya", name: "Priya Sharma", avatarUrl: friends[1].avatarUrl },
      createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    },
    {
      id: "m_2",
      imageUrl:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
      caption: "Movie night popcorn disaster",
      uploader: { id: "f_rahul", name: "Rahul Mehta", avatarUrl: friends[0].avatarUrl },
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  c_family: [
    {
      id: "m_3",
      imageUrl:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
      caption: "Sunday dinner, as always",
      uploader: { id: "f_riya", name: "Riya Kapoor", avatarUrl: friends[3].avatarUrl },
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

export const messagesByCircle = {
  c_bestfriends: [
    {
      id: "msg_1",
      content: "guys I found the manali photos 😭",
      imageUrl: null,
      sender: { id: "f_priya", name: "Priya Sharma", avatarUrl: friends[1].avatarUrl },
      createdAt: new Date(Date.now() - 65 * 60 * 1000).toISOString(),
    },
    {
      id: "msg_2",
      content: null,
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&auto=format&fit=crop",
      sender: { id: "f_priya", name: "Priya Sharma", avatarUrl: friends[1].avatarUrl },
      createdAt: new Date(Date.now() - 64 * 60 * 1000).toISOString(),
    },
    {
      id: "msg_3",
      content: "wait this is so unfair how are you this photogenic",
      imageUrl: null,
      sender: { id: "f_rahul", name: "Rahul Mehta", avatarUrl: friends[0].avatarUrl },
      createdAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    },
    {
      id: "msg_4",
      content: "same time next year?",
      imageUrl: null,
      sender: { id: "u_001", name: "Anya Kapoor", avatarUrl: currentUser.avatarUrl },
      createdAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    },
  ],
};

export const onlineUserIds = new Set(
  friends.filter((f) => f.status === "online").map((f) => f.id)
);

export const incomingFriendRequests = [
  {
    id: "fr_1",
    sender: { id: "f_karan", name: "Karan Singh", avatarUrl: friends[4].avatarUrl },
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

// People you're not already friends with, for the Find Friends search.
export const discoverableUsers = [
  { id: "u_100", name: "Meera Nair", avatarUrl: "https://i.pravatar.cc/150?img=25" },
  { id: "u_101", name: "Dev Kulkarni", avatarUrl: "https://i.pravatar.cc/150?img=33" },
  { id: "u_102", name: "Ishaan Bhatt", avatarUrl: "https://i.pravatar.cc/150?img=52" },
];

export const importantDates = [
  { id: "d_1", label: "Mom's Birthday", date: "2026-09-03T00:00:00.000Z" },
  { id: "d_2", label: "Graduation Day", date: "2026-06-15T00:00:00.000Z" },
];
