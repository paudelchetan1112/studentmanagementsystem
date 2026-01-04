import mongoose from "mongoose";
const MONGODB_URI=process.env.MONGODB_URL;

let isConnected=false;
async function dbConnect() {
    if(isConnected){
        console.log("mongo db is already connected")
        return 
    }

    try{
  const db = await mongoose.connect(MONGODB_URI)
        console.log("mongo db connected successfully ", db)
        isConnected=db.connections[0].readyState===1
    }
    catch(error){
        console.log("error while connecting db", error)
        throw error;
    }

}
export default dbConnect