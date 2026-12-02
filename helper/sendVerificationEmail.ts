import { resend } from "@/lib/resend";
import VerificationEmail from "@/emails/verificationEmails";
import { APIResponse } from "@/types/APIResponse";
import { email, string } from "zod";

export async function sendVerificationEmail(
    email : string,
    userName : string,
    verfiyCode : string

) : Promise<APIResponse> { 
    //TODO: fix this error by returning a type 
    try {
        await resend.emails.send({
        from: 'Acme <onboarding@resend.dev>',
        to: email,
        subject: 'Verification Code From Myapplication',
        react: VerificationEmail({username: userName, otp: verfiyCode}),
    });
        return {success: true, message : "Verfication email has been sent sucessfully !"}        
    } catch (emailError) {
        console.log("error sending verification email !!",emailError)
        return {success: false, message : "Failed to send verification email"}
    }

 } 