import CredentialsProvider from "next-auth/providers/credentials"; 
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/Model/User.Model";
import { NextAuthOptions } from "next-auth";
import bcrypt from "bcryptjs";
import { email } from "zod";

export const authOption : NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text ", placeholder: "jsmith@example.com" },
                password: { label: "Password", type: "password" },
        },
        async authorize(credentials : any) : Promise<any> {
            await dbConnect()
            try {
                const user = await UserModel.findOne({
                    $or:[
                        {email : credentials.identifier.email},
                        {userName:credentials.identifier.userName} 

                    ] // mongodb provides this array will be searched 
                })
                if (!user) {
                    throw new Error("NO user found with this email or userName")     
                }
                if (!user.isVerified) {
                    throw new Error("User is not verified! Please verify your account")     
                }

               const isPasswordCorrect =  await bcrypt.compare(credentials.password,user.password)

               if (isPasswordCorrect) {
                return user
                
               } else {
                throw new Error("Password didn't match to your previous password,WRONG PASSWORD !!")
                
               }

                
            } catch (err: any) {
                throw new Error(err)
                
            }
       
    },
        })
    ],
    callbacks: {
        async jwt({ token, user }) {

            if(user){
                token._id = user._id?.toString()
                token.isVerified = user.isVerified
                token.isAcceptingMessages = user.isAcceptingMessages
                token.userName = user.userName
            }
            return token
        },
        async session({ session,token }) {
            if (token) {
                session.user._id = token._id 
                session.user.isverified = token.isVerified
                
            }

            return session
            },


    },
    pages : {
        signIn : '/sign-in'
    },
    session : {
        strategy : "jwt"
    },
    secret : process.env.NEXTAUTH_SECRET,
}