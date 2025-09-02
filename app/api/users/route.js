import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import protect from "@/lib/protect";

export default async function handler(req, res){
    try {
        const user = await protect(req, res);

        return res.status(200).json({
            message: "Access to protected route successfully made",
            user,
        });
    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
}
