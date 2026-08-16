import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`Mongodb connected: ${connect.connection.host}`);
    } catch (error) {
        console.log(`database connection error: ${error.message}`);
        process.exit(1)
    }
} 

export default connectDB;