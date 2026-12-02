import mongoose, { Document, Schema } from "mongoose";

export interface Messages extends Document {
    message: string; // typescript ki string small me hoti h mongoose ki String capital S me hoti h
    createdAt: Date;
}

const messageSchema : Schema<Messages> = new Schema({
    message: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        required: true,
    },
});

export interface User extends Document {
    userName : string; 
    email : string;
    password : string;
    verificationCode : string;
    verficationCodeExpiry : Date;
    isVerified : boolean;
    isAceptingMessages : boolean;
    createdAt : Date;
    dateOfBirth : Date;
    messages : Messages[]; // array of messages
}

const userSchema : Schema<User> = new Schema({
    userName : {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        unique: true,
    },
    email : {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g, "Email is invalid"],
    },
    password : {
        type: String,
        required: [true, "Password is required"],
        match: [/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm, "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character"],
    },
    verificationCode : {
        type: String,
        required: [true, "Verification code is required"],
    },
    verficationCodeExpiry : {
        type: Date,
        required: true,
    },
    isVerified : {
        type: Boolean,
        default: false,
        required: true,
    },
    isAceptingMessages : {
        type: Boolean,
        default: true,
        required: true,
    },
    createdAt : {
        type: Date,
        default: Date.now,
        required: true,
    },
    dateOfBirth : {
        type: Date,
        required: true,
    },
    messages : [messageSchema], // array of messages
});

const UserModel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>("User", userSchema));

export default UserModel;