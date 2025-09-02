import mongoose from "mongoose";

const UserSchema = new mongoose.Schema (
    {
        name: {
            type: String,
            required: [true, "Please enter your name."],
            minlength: [2, "The name must be at least 2 characters."]
        },
        surname: {
            type: String,
            required: [true, "Please enter your surname."],
            minlength: [2, "The surname must be at least 2 characters."]
        },
        email: {
            type: String,
            required: [true, "Please provide an email address."],
            unique: true,
            match: [/\S+@\S+\.\S+/, "Invalid email format"]
        },
        password: {
            type: String,
            required: [true, "Please enter a password."],
            minlength: [8, 'The password must be at least 8 characters']
        },
        rol: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        avatarUrl: {
            type: String,
            required: false
        },
        emailVerified: {
            type: Boolean,
            required: false
        },
        verificationToken: {
            type: String,
            required: false
        },
        verificationTokenExpires: {
            type: String,
            required: false
        },
        resetPasswordToken: {
            type: String,
            required: false
        },
        loginAttempts: {
            type: Number,
            required: false
        },
        lockedOutUntil: {
            type: Date,
            required: false
        },
    },
    {
    timestamps: true,
    }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;