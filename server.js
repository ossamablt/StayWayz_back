import express from 'express';
import "dotenv/config";
import cors from 'cors';
import connectDB from './configs/db.js';
import {clerkMiddleware} from '@clerk/express'
import clerkWebhooks from './controllers/clerkWebhooks.js';
connectDB()



const app =express();

app.use(cors());


//middleware
app.use(express.json())
app.use(clerkMiddleware())


//api to listen for clerk webhooks
app.use('/api/webhooks/clerk',clerkWebhooks);



app.get('/', (req, res) => {
    res.send('api is working success!');
});
const PORT = process.env.PORT || 3000;  

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});