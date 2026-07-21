import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
            select: false,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
        },

        address: {
            type: String,
            required: true,
            trim: true,
        },

        role: {
            type: String,
            enum: [
                "donor",
                "foundation",
                "admin",
            ],
            required: true,
        },

        isVerified: {
            type: Boolean,
            default() {
                return this.role !== "foundation";
            },
        },

        organizationName: {
            type: String,
            default: "",
            trim: true,
        },

        peopleCount: {
            type: Number,
            default: 0,
        },

        vehicleAvailable: {
            type: Boolean,
            default: false,
        },

        profileImage: {
            url: {
                type: String,
                default: "",
            },

            public_id: {
                type: String,
                default: "",
            },
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },

            coordinates: {
                type: [Number],
                required: true,

                validate: {
                    validator(value) {
                        return (
                            value.length === 2 &&
                            value.every(
                                (num) =>
                                    typeof num ===
                                    "number"
                            )
                        );
                    },

                    message:
                        "Coordinates must contain longitude and latitude",
                },
            },
        },
    },
    {
        timestamps: true,
    }
);

userSchema.index({
    location: "2dsphere",
});

userSchema.pre(
    "save",
    async function (next) {
        if (
            !this.isModified(
                "password"
            )
        ) {
            return next();
        }

        const salt =
            await bcrypt.genSalt(
                10
            );

        this.password =
            await bcrypt.hash(
                this.password,
                salt
            );

        next();
    }
);

userSchema.methods.comparePassword =
    async function (
        enteredPassword
    ) {
        return bcrypt.compare(
            enteredPassword,
            this.password
        );
    };

export default mongoose.model(
    "User",
    userSchema
);