import mongoose from "mongoose";

const connectDB =async ()=>{
    try {
        mongoose.connections.on('connected',()=>console.log("database connected"));
        await mongoose.connect(`${process.env.MONGODB_URL}/StayWayz`)
        
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB;