import { Messages } from "@/Model/User.Model"


export interface APIResponse {
    success : boolean
    message : string
    isAcceptingMessage? : boolean
    Messages? : Array<Messages>
}
