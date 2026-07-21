import Request from "../models/Request.mjs";
import Donation from "../models/Donation.mjs";
import Notification from "../models/Notification.mjs";
import { io, onlineUsers } from "../server.mjs";

// Create request
export const createRequest = async (
    req,
    res
) => {
    try {
        const {
            donationId,
            message,
        } = req.body;

        const donation =
            await Donation.findById(
                donationId
            );

        if (!donation) {
            return res.status(404).json({
                success: false,
                message:
                    "Donation not found",
            });
        }

        if (
            donation.donor.toString() ===
            req.user._id.toString()
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "You cannot request your own donation",
            });
        }

        if (
            donation.status ===
            "accepted"
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Donation already accepted",
            });
        }

        const existingRequest =
            await Request.findOne({
                donation: donationId,
                foundation:
                    req.user._id,
            });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message:
                    "You have already requested this donation",
            });
        }

        const request =
            await Request.create({
                donation:
                    donationId,
                foundation:
                    req.user._id,
                message,
            });

        const notification =
            await Notification.create(
                {
                    sender:
                        req.user._id,

                    receiver:
                        donation.donor,

                    title:
                        "New Request",

                    message: `${req.user.name} requested "${donation.foodName}"`,

                    type:
                        "food_request",
                }
            );

        const donorSocket =
            onlineUsers.get(
                donation.donor.toString()
            );

        if (donorSocket) {
            io.to(
                donorSocket
            ).emit(
                "new-request",
                {
                    _id: notification._id,

                    title:
                        notification.title,

                    message:
                        notification.message,

                    donationId:
                        donation._id,

                    foundationId:
                        req.user._id,

                    foundationName:
                        req.user.name,

                    foodName:
                        donation.foodName,

                    createdAt:
                        notification.createdAt,
                }
            );
        }

        io.emit(
            "donation-requested",
            {
                donationId:
                    donation._id,
            }
        );

        res.status(201).json({
            success: true,
            message:
                "Request sent successfully",
            request,
        });
    } catch (error) {
        console.error(
            "Create request error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                error.message,
        });
    }
};

// Get my requests
export const getMyRequests =
    async (req, res) => {
        try {
            const requests =
                await Request.find({
                    foundation:
                        req.user._id,
                })
                    .populate({
                        path: "donation",

                        populate: {
                            path: "donor",

                            select:
                                "name phone address",
                        },
                    })
                    .populate(
                        "foundation",
                        "name organizationName"
                    )
                    .sort({
                        createdAt: -1,
                    });

            res.status(200).json({
                success: true,
                count:
                    requests.length,
                requests,
            });
        } catch (error) {
            console.error(
                "Get requests error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Get requests for donation
export const getDonationRequests =
    async (req, res) => {
        try {
            const donation =
                await Donation.findById(
                    req.params.id
                );

            if (!donation) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Donation not found",
                });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res.status(403).json({
                    success: false,
                    message:
                        "Unauthorized",
                });
            }

            const requests =
                await Request.find({
                    donation:
                        req.params.id,
                })
                    .populate(
                        "foundation",
                        "name email phone organizationName peopleCount address"
                    )
                    .sort({
                        createdAt: -1,
                    });

            res.status(200).json({
                success: true,
                count:
                    requests.length,
                requests,
            });
        } catch (error) {
            console.error(
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Accept request
export const acceptRequest =
    async (req, res) => {
        try {
            const request =
                await Request.findById(
                    req.params.id
                ).populate(
                    "foundation",
                    "name"
                );

            if (!request) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Request not found",
                });
            }

            const donation =
                await Donation.findById(
                    request.donation
                );

            if (!donation) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Donation not found",
                });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res.status(403).json({
                    success: false,
                    message:
                        "Unauthorized",
                });
            }

            if (
                donation.status ===
                "accepted"
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Donation already accepted",
                });
            }

            request.status =
                "accepted";

            await request.save();

            donation.status =
                "accepted";

            donation.acceptedBy =
                request.foundation._id;

            await donation.save();

            await Request.updateMany(
                {
                    donation:
                        donation._id,

                    _id: {
                        $ne:
                            request._id,
                    },
                },
                {
                    status:
                        "rejected",
                }
            );

            const notification =
                await Notification.create(
                    {
                        sender:
                            req.user._id,

                        receiver:
                            request
                                .foundation
                                ._id,

                        title:
                            "Request Accepted",

                        message: `Your request for "${donation.foodName}" has been accepted.`,

                        type:
                            "accepted",
                    }
                );

            const foundationSocket =
                onlineUsers.get(
                    request.foundation._id.toString()
                );

            if (
                foundationSocket
            ) {
                io.to(
                    foundationSocket
                ).emit(
                    "request-accepted",
                    {
                        _id: notification._id,

                        title:
                            notification.title,

                        message:
                            notification.message,

                        donationId:
                            donation._id,

                        foodName:
                            donation.foodName,

                        createdAt:
                            notification.createdAt,
                    }
                );
            }

            io.emit(
                "donation-updated",
                {
                    donationId:
                        donation._id,

                    status:
                        "accepted",
                }
            );

            res.status(200).json({
                success: true,
                message:
                    "Request accepted successfully",
                request,
            });
        } catch (error) {
            console.error(
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Reject request
export const rejectRequest =
    async (req, res) => {
        try {
            const request =
                await Request.findById(
                    req.params.id
                ).populate(
                    "foundation",
                    "name"
                );

            if (!request) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Request not found",
                });
            }

            const donation =
                await Donation.findById(
                    request.donation
                );

            if (!donation) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Donation not found",
                });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res.status(403).json({
                    success: false,
                    message:
                        "Unauthorized",
                });
            }

            if (
                request.status ===
                "accepted"
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Accepted request cannot be rejected",
                });
            }

            request.status =
                "rejected";

            await request.save();

            const notification =
                await Notification.create(
                    {
                        sender:
                            req.user._id,

                        receiver:
                            request
                                .foundation
                                ._id,

                        title:
                            "Request Rejected",

                        message: `Your request for "${donation.foodName}" has been rejected.`,

                        type:
                            "rejected",
                    }
                );

            const foundationSocket =
                onlineUsers.get(
                    request.foundation._id.toString()
                );

            if (
                foundationSocket
            ) {
                io.to(
                    foundationSocket
                ).emit(
                    "request-rejected",
                    {
                        _id: notification._id,

                        title:
                            notification.title,

                        message:
                            notification.message,

                        donationId:
                            donation._id,

                        foodName:
                            donation.foodName,

                        createdAt:
                            notification.createdAt,
                    }
                );
            }

            res.status(200).json({
                success: true,
                message:
                    "Request rejected successfully",
                request,
            });
        } catch (error) {
            console.error(
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };