import User from "../models/user.js"
import { Webhook } from "svix"

const webhookSecret = async (req,res)=>{
try {
   // svix intance with clerk webhookSecret
    const whouk =new webhookSecret(process.env.clerk_webhook_secret)

    const headers={"svix-id":req.headers["svix-id"],
    "svix-timestamp":req.headers["svix-timestamp"],
    "svix-signature":req.headers["svix-signature"]};


    // verify the webhook
    await whouk.verify
      (JSON.stringify(req.body),headers)


      //getting data from request body 

      const {type,data}=req.body
      const userData ={
        _id:data.id,
        email:data.email_address[0].email_address,
        username:data.first_name+""+data.last_name,
        image:data.image_url,
      }
      //switch case to handle different webhook types
      switch (type) {
        case "user.created":
          //create user in database
         await User.create(userData)
         
          break;
        case "user.updated":
          //update user in database
           await User.findByIdAndUpdate(data.id,userData)
         break;
        case "user.deleted":
          //delete user from database
          await User.findByIdAndDelete(data.id)
          res.status(200).json({message:"User deleted successfully"})
          break;
        default:
         break;
      }
      res.json({success:true,message:"webhook recieved successfully"})
    
} catch (error) {
    console.log(error)
    res.json({success:false,message:"webhook error"})
}
}
export default clerkWebhooks;