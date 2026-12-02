
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/Model/User.Model";
import bcrypt from 'bcryptjs';
import { sendVerificationEmail } from "@/helper/sendVerificationEmail";
import { success } from "zod";
import { response } from "express";

export async function POST(request : Request) {
    await dbConnect()

    try {

        //TODO awaits from here 
        const {userName, email, Password } = await request.json()

        const existingUserVerifiedByUserName= await UserModel.findOne({
            userName,
            isVerified : true,
        })

        if(existingUserVerifiedByUserName) {
            return Response.json({ // response.json and Response.json are different 
                success : false,
                message : "UserName is already taken",
            },{
                status : 400,
            })
        }

        const ExistingUserByEmail  = await UserModel.findOne({email})

        const verifyCode = Math.floor(100000 + Math.random()*900000).toString()

        if (ExistingUserByEmail) {
            if(ExistingUserByEmail.isVerified){
                return Response.json({
                success : false,
                message : "User already exist with this email. ",
            },{
                status : 400,
            })

            }
            else{
                const hashedPassword = await bcrypt.hash(Password,10)
                ExistingUserByEmail.password = hashedPassword
                ExistingUserByEmail.verificationCode = verifyCode
                ExistingUserByEmail.verficationCodeExpiry = new Date(Date.now()+ 3600000)

                await ExistingUserByEmail.save()
                
            }

        }
        else {
            const hashedPassword = await bcrypt.hash(Password,10)
            const expiryDate = new Date()
            const DOB = new Date()
            expiryDate.setHours(expiryDate.getHours()+ 1)
            const newUser = new UserModel({
                    userName : userName, 
                    email : email,
                    password : hashedPassword,
                    verificationCode : verifyCode,
                    verficationCodeExpiry : expiryDate,
                    isVerified : false,
                    isAceptingMessages : true,
                    dateOfBirth : DOB,
                    messages : [],// array of messages
            })
            await newUser.save()
        }
        // send verification email 
        const emailResponse = await sendVerificationEmail(email,userName,verifyCode);

        if (!emailResponse.success) {
            return Response.json({
                success : false,
                message : emailResponse.message,
            },{
                status : 500,
            })
            
        }
        else{
            return Response.json({
                success : true,
                message : "Verification email has been sent successfully!, please verify your email",
            },{
                status : 201,
            })
        }
        
        
    } catch (error) {
        console.error("Error registering the user ", error)
        return Response.json({
            success : false,
            message : "Error Registoring the user "
        })
    }
    
}

