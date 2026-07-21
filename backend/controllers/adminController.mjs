import User from "../models/User.mjs";
import Donation from "../models/Donation.mjs";

// Get all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            count: users.length,
            users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Verify foundation
// export const verifyFoundation = async (req, res) => {
//     try {
//         const foundation = await User.findById(req.params.id);

//         if (!foundation) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Foundation not found",
//             });
//         }

//         foundation.isVerified = true;

//         await foundation.save();

//         res.status(200).json({
//             success: true,
//             message: "Foundation verified",
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: error.message,
//         });
//     }
// };
export const verifyFoundation = async (req, res) => {
    try {
        const foundation =
            await User.findById(
                req.params.id
            );

        if (!foundation) {
            return res.status(404).json({
                success: false,
                message:
                    "Foundation not found",
            });
        }

        if (
            foundation.role !==
            "foundation"
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "User is not a foundation",
            });
        }

        if (
            foundation.isVerified
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Foundation already verified",
            });
        }

        await User.updateOne(
            {
                _id: foundation._id,
            },
            {
                $set: {
                    isVerified: true,
                },
            }
        );

        res.status(200).json({
            success: true,
            message:
                "Foundation verified successfully",
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message:
                error.message,
        });
    }
};

// Delete user
export const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Dashboard stats
export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const totalDonors = await User.countDocuments({
            role: "donor",
        });

        const totalFoundations = await User.countDocuments({
            role: "foundation",
        });

        const totalDonations = await Donation.countDocuments();

        const deliveredDonations =
            await Donation.countDocuments({
                status: "delivered",
            });

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalDonors,
                totalFoundations,
                totalDonations,
                deliveredDonations,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};