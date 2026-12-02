
import mongoose from "mongoose";    

type ConnectionObject = {
    isConnected? : number,// optional if comes it will be in number format
}

const connection: ConnectionObject ={}

async function dbConnect(): Promise<void> {
    if (connection.isConnected) {
        console.log("database is already connected");
        return
    }
    try {
        const db = await mongoose.connect(process.env.MONGODB_URL || '',{})
        console.log(db)
        connection.isConnected = db.connections[0].readyState
        console.log("DB connected Sucessfully!!",db.connections)
        
    } catch (error) {
        console.log("DB connection is falied",error)
        process.exit(1)
    }
    
}

export default dbConnect;