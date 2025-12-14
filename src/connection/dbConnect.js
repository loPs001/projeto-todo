import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function conectadaBanco () {
    mongoose.connect(process.env.DB_KEY_ACCESS);
    return mongoose.connection;
};

export default conectadaBanco;