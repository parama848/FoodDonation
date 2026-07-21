import express from "express";

import {
    createDonation,
    getAllDonations,
    getDonationById,
    getMyDonations,
    updateDonation,
    deleteDonation,
    updateDonationStatus,
    getNearbyDonations,
} from "../controllers/donationController.mjs";

import protect from "../middleware/authMiddleware.mjs";
import authorize from "../middleware/roleMiddleware.mjs";
import upload from "../middleware/uploadMiddleware.mjs";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.get(
    "/",
    getAllDonations
);

/*
|--------------------------------------------------------------------------
| Donor Routes
|--------------------------------------------------------------------------
*/

router.get(
    "/my/donations",
    protect,
    authorize("donor"),
    getMyDonations
);

router.post(
    "/",
    protect,
    authorize("donor"),
    upload.single("image"),
    createDonation
);

router.put(
    "/:id",
    protect,
    authorize("donor"),
    upload.single("image"),
    updateDonation
);

router.delete(
    "/:id",
    protect,
    authorize("donor"),
    deleteDonation
);

router.patch(
    "/:id/status",
    protect,
    authorize("donor"),
    updateDonationStatus
);

/*
|--------------------------------------------------------------------------
| Foundation Routes
|--------------------------------------------------------------------------
*/

router.get(
    "/nearby",
    protect,
    authorize("foundation"),
    getNearbyDonations
);

/*
|--------------------------------------------------------------------------
| Dynamic Route (MUST BE LAST)
|--------------------------------------------------------------------------
*/

router.get(
    "/:id",
    getDonationById
);

export default router;