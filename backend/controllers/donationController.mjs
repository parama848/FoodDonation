import Donation from "../models/Donation.mjs";
import getAllowedDistance from "../utils/getAllowedDistance.mjs";
import calculateDistance from "../utils/calculateDistance.mjs";

// Create Donation
export const createDonation = async (req, res) => {
    try {
        const {
            foodName,
            category,
            foodType,
            quantity,
            servesPeople,
            description,
            preparationTime,
            expiryTime,
            contactNumber,
            address,
            latitude,
            longitude,
        } = req.body;

        if (
            !foodName ||
            !category ||
            !foodType ||
            !quantity ||
            !servesPeople ||
            !preparationTime ||
            !expiryTime ||
            !contactNumber ||
            !address
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Please fill all required fields",
            });
        }

        if (
            latitude === undefined ||
            longitude === undefined
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Latitude and longitude are required",
            });
        }

        const parsedLatitude =
            Number(latitude);

        const parsedLongitude =
            Number(longitude);

        if (
            isNaN(parsedLatitude) ||
            isNaN(parsedLongitude)
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid location coordinates",
            });
        }

        const prep = new Date(
            preparationTime
        );

        const expiry = new Date(
            expiryTime
        );

        if (prep >= expiry) {
            return res.status(400).json({
                success: false,
                message:
                    "Expiry time must be after preparation time",
            });
        }

        if (expiry <= new Date()) {
            return res.status(400).json({
                success: false,
                message:
                    "Expiry time cannot be in the past",
            });
        }

        const donation =
            await Donation.create({
                donor: req.user._id,

                foodName,
                category,
                foodType,
                quantity,
                servesPeople,
                description,
                preparationTime,
                expiryTime,
                contactNumber,
                address,

                location: {
                    type: "Point",
                    coordinates: [
                        parsedLongitude,
                        parsedLatitude,
                    ],
                },

                image: req.file
                    ? {
                          url: req.file.path,
                          public_id:
                              req.file
                                  .filename,
                      }
                    : {
                          url: "",
                          public_id: "",
                      },

                status: "available",
            });

        return res.status(201).json({
            success: true,
            message:
                "Donation created successfully",
            donation,
        });
    } catch (error) {
        console.error(
            "Create donation error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                "Something went wrong",
        });
    }
};

// Get all donations
export const getAllDonations = async (
    req,
    res
) => {
    try {
        const donations =
            await Donation.find()
                .populate(
                    "donor",
                    "name email phone"
                )
                .populate(
                    "acceptedBy",
                    "name organizationName phone"
                )
                .sort({
                    createdAt: -1,
                });

        res.status(200).json({
            success: true,
            count:
                donations.length,
            donations,
        });
    } catch (error) {
        console.error(
            "Get donations error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                error.message,
        });
    }
};

// Get donation by ID
export const getDonationById =
    async (req, res) => {
        try {
            const donation =
                await Donation.findById(
                    req.params.id
                )
                    .populate(
                        "donor",
                        "name email phone address"
                    )
                    .populate(
                        "acceptedBy",
                        "name organizationName phone address"
                    );

            if (!donation) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,
                        message:
                            "Donation not found",
                    });
            }

            res.status(200).json({
                success: true,
                donation,
            });
        } catch (error) {
            console.error(
                "Get donation by ID error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Get my donations
export const getMyDonations =
    async (req, res) => {
        try {
            const donations =
                await Donation.find(
                    {
                        donor:
                            req.user
                                ._id,
                    }
                )
                    .populate(
                        "acceptedBy",
                        "name organizationName phone"
                    )
                    .sort({
                        createdAt: -1,
                    });

            res.status(200).json({
                success: true,
                count:
                    donations.length,
                donations,
            });
        } catch (error) {
            console.error(
                "Get my donations error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Update donation
export const updateDonation =
    async (req, res) => {
        try {
            const donation =
                await Donation.findById(
                    req.params.id
                );

            if (!donation) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,
                        message:
                            "Donation not found",
                    });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res
                    .status(403)
                    .json({
                        success:
                            false,
                        message:
                            "You are not authorized",
                    });
            }

            if (
                donation.status ===
                    "accepted" ||
                donation.status ===
                    "delivered"
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,
                        message:
                            "This donation cannot be edited",
                    });
            }

            const updatedData = {
                ...req.body,
            };

            if (
                req.body.latitude &&
                req.body.longitude
            ) {
                const parsedLatitude =
                    Number(
                        req.body
                            .latitude
                    );

                const parsedLongitude =
                    Number(
                        req.body
                            .longitude
                    );

                if (
                    isNaN(
                        parsedLatitude
                    ) ||
                    isNaN(
                        parsedLongitude
                    )
                ) {
                    return res
                        .status(
                            400
                        )
                        .json({
                            success:
                                false,
                            message:
                                "Invalid coordinates",
                        });
                }

                updatedData.location =
                    {
                        type: "Point",
                        coordinates:
                            [
                                parsedLongitude,
                                parsedLatitude,
                            ],
                    };
            }

            if (req.file) {
                updatedData.image =
                    {
                        url: req.file
                            .path,
                        public_id:
                            req.file
                                .filename,
                    };
            }

            const updatedDonation =
                await Donation.findByIdAndUpdate(
                    req.params.id,
                    updatedData,
                    {
                        new: true,
                        runValidators: true,
                    }
                );

            res.status(200).json({
                success: true,
                message:
                    "Donation updated successfully",
                donation:
                    updatedDonation,
            });
        } catch (error) {
            console.error(
                "Update donation error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Delete donation
export const deleteDonation =
    async (req, res) => {
        try {
            const donation =
                await Donation.findById(
                    req.params.id
                );

            if (!donation) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,
                        message:
                            "Donation not found",
                    });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res
                    .status(403)
                    .json({
                        success:
                            false,
                        message:
                            "You are not authorized",
                    });
            }

            if (
                donation.status ===
                    "accepted" ||
                donation.status ===
                    "delivered"
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,
                        message:
                            "Accepted donations cannot be deleted",
                    });
            }

            await donation.deleteOne();

            res.status(200).json({
                success: true,
                message:
                    "Donation deleted successfully",
            });
        } catch (error) {
            console.error(
                "Delete donation error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Update donation status
export const updateDonationStatus =
    async (req, res) => {
        try {
            const { status } =
                req.body;

            const allowedStatuses =
                [
                    "available",
                    "accepted",
                    "delivered",
                    "expired",
                ];

            if (
                !allowedStatuses.includes(
                    status
                )
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,
                        message:
                            "Invalid status",
                    });
            }

            const donation =
                await Donation.findById(
                    req.params.id
                );

            if (!donation) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,
                        message:
                            "Donation not found",
                    });
            }

            if (
                donation.donor.toString() !==
                req.user._id.toString()
            ) {
                return res
                    .status(403)
                    .json({
                        success:
                            false,
                        message:
                            "You are not authorized",
                    });
            }

            donation.status =
                status;

            await donation.save();

            res.status(200).json({
                success: true,
                message:
                    "Donation status updated successfully",
                donation,
            });
        } catch (error) {
            console.error(
                "Update status error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Get nearby donations
export const getNearbyDonations =
    async (req, res) => {
        try {
            const user =
                req.user;

            if (
                !user.location ||
                !user.location
                    .coordinates
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,
                        message:
                            "User location not found",
                    });
            }

            const [
                userLongitude,
                userLatitude,
            ] =
                user.location
                    .coordinates;

            const donations =
                await Donation.find(
                    {
                        status: {
                            $in: [
                                "available",
                            ],
                        },
                    }
                )
                    .populate(
                        "donor",
                        "name phone address"
                    )
                    .sort({
                        createdAt: -1,
                    });

            const nearbyDonations =
                donations.filter(
                    (
                        donation
                    ) => {
                        const maxDistance =
                            getAllowedDistance(
                                donation.expiryTime
                            );

                        const [
                            donationLongitude,
                            donationLatitude,
                        ] =
                            donation
                                .location
                                .coordinates;

                        const distance =
                            calculateDistance(
                                userLatitude,
                                userLongitude,
                                donationLatitude,
                                donationLongitude
                            );

                        return (
                            distance <=
                            maxDistance /
                                1000
                        );
                    }
                );

            res.status(200).json({
                success: true,
                count:
                    nearbyDonations.length,
                donations:
                    nearbyDonations,
            });
        } catch (error) {
            console.error(
                "Nearby donations error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };