import express from "express";

import {
  createRequest,
  getMyRequests,
  getDonationRequests,
  acceptRequest,
  rejectRequest,
} from "../controllers/requestController.mjs";

import protect from "../middleware/authMiddleware.mjs";
import authorize from "../middleware/roleMiddleware.mjs";

const router = express.Router();

// Foundation

router.post("/", protect, authorize("foundation"), createRequest);

router.get("/my-requests", protect, authorize("foundation"), getMyRequests);

// Donor

router.get("/donation/:id", protect, authorize("donor"), getDonationRequests);

router.patch("/:id/accept", protect, authorize("donor"), acceptRequest);

router.patch("/:id/reject", protect, authorize("donor"), rejectRequest);
export default router;
