import User from "../models/User.mjs";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.mjs";

export const registerUser =
    async (req, res) => {
        try {
            const {
                name,
                email,
                password,
                phone,
                address,
                role,
                latitude,
                longitude,
                organizationName,
                peopleCount,
                vehicleAvailable,
            } = req.body;

            if (
                !name ||
                !email ||
                !password ||
                !phone ||
                !address ||
                !role
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,

                        message:
                            "Please fill all required fields",
                    });
            }

            if (
                ![
                    "donor",
                    "foundation",
                    "admin",
                ].includes(role)
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,

                        message:
                            "Invalid role",
                    });
            }

            if (
                password.length <
                6
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,

                        message:
                            "Password must be at least 6 characters",
                    });
            }

            const existingUser =
                await User.findOne(
                    {
                        email,
                    }
                );

            if (
                existingUser
            ) {
                return res
                    .status(400)
                    .json({
                        success:
                            false,

                        message:
                            "User already exists",
                    });
            }

            const user =
                await User.create(
                    {
                        name,
                        email,
                        password,
                        phone,
                        address,
                        role,

                        location:
                            {
                                type: "Point",

                                coordinates:
                                    [
                                        Number(
                                            longitude
                                        ),

                                        Number(
                                            latitude
                                        ),
                                    ],
                            },

                        organizationName:
                            role ===
                            "foundation"
                                ? organizationName
                                : "",

                        peopleCount:
                            role ===
                            "foundation"
                                ? Number(
                                      peopleCount
                                  )
                                : 0,

                        vehicleAvailable:
                            role ===
                            "foundation"
                                ? vehicleAvailable ===
                                      true ||
                                  vehicleAvailable ===
                                      "true"
                                : false,
                    }
                );

            const token =
                generateToken(
                    user._id
                );

            const userData =
                await User.findById(
                    user._id
                ).select(
                    "-password"
                );

            res.status(
                201
            ).json({
                success: true,
                token,
                user: userData,
            });
        } catch (error) {
            console.error(
                "Register error:",
                error
            );

            res.status(
                500
            ).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

export const loginUser =
    async (req, res) => {
        try {
            const {
                email,
                password,
            } = req.body;

            const user =
                await User.findOne(
                    {
                        email,
                    }
                ).select(
                    "+password"
                );

            if (
                !user
            ) {
                return res
                    .status(401)
                    .json({
                        success:
                            false,

                        message:
                            "Invalid credentials",
                    });
            }

            const isMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (
                !isMatch
            ) {
                return res
                    .status(401)
                    .json({
                        success:
                            false,

                        message:
                            "Invalid credentials",
                    });
            }

            const token =
                generateToken(
                    user._id
                );

            const userData =
                await User.findById(
                    user._id
                ).select(
                    "-password"
                );

            res.status(
                200
            ).json({
                success: true,
                token,
                user: userData,
            });
        } catch (error) {
            res.status(
                500
            ).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

export const getProfile =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user._id
                ).select(
                    "-password"
                );

            if (
                !user
            ) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,

                        message:
                            "User not found",
                    });
            }

            res.status(
                200
            ).json({
                success: true,
                user,
            });
        } catch (error) {
            res.status(
                500
            ).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

export const updateProfile =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user._id
                );

            if (
                !user
            ) {
                return res
                    .status(404)
                    .json({
                        success:
                            false,

                        message:
                            "User not found",
                    });
            }

            const {
                name,
                phone,
                address,
                latitude,
                longitude,
                organizationName,
                peopleCount,
                vehicleAvailable,
            } = req.body;

            if (name)
                user.name =
                    name;

            if (phone)
                user.phone =
                    phone;

            if (address)
                user.address =
                    address;

            if (
                latitude &&
                longitude
            ) {
                user.location =
                    {
                        type: "Point",

                        coordinates:
                            [
                                Number(
                                    longitude
                                ),

                                Number(
                                    latitude
                                ),
                            ],
                    };
            }

            if (
                user.role ===
                "foundation"
            ) {
                user.organizationName =
                    organizationName;

                user.peopleCount =
                    Number(
                        peopleCount
                    );

                user.vehicleAvailable =
                    vehicleAvailable ===
                        true ||
                    vehicleAvailable ===
                        "true";
            }

            await user.save();

            const updatedUser =
                await User.findById(
                    user._id
                ).select(
                    "-password"
                );

            res.status(
                200
            ).json({
                success: true,
                message:
                    "Profile updated successfully",
                user: updatedUser,
            });
        } catch (error) {
            res.status(
                500
            ).json({
                success: false,
                message:
                    error.message,
            });
        }
    };