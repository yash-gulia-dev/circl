import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  listFriends,
  listIncomingRequests,
  sendFriendRequest,
  acceptFriendRequest,
  declineFriendRequest,
  removeFriend,
  searchUsers,
} from "../controllers/friends.controller.js";

const router = Router();
router.use(requireAuth);

router.get("/", listFriends);
router.get("/search", searchUsers);
router.get("/requests", listIncomingRequests);
router.post("/requests", sendFriendRequest);
router.patch("/requests/:id/accept", acceptFriendRequest);
router.patch("/requests/:id/decline", declineFriendRequest);
router.delete("/:id", removeFriend);

export default router;
