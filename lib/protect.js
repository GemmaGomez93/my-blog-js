import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';

export default async function protect(req, res) {
    await connectToDatabase();

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startWith("Bearer ")) {
        res.status(401).json({ message: "Access denied, missing token"});
        throw new Error ("Access denied, missing token");
    }

    const token = authHeader.split(" ")[1];

    try {
        //verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //Search for the user in DB without including password
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            res.status(404).json({message: "User not found"});
            throw new Error("User not found");
        }

        //Add user to the request to use it in API

        req.user = user;
        return user;
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
        throw new Error("Invalid or expired token")
    }
}