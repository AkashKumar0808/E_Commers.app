import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRoute from './routes/productRoute.js'
import dotenv from "dotenv";
import cartRouter from './routes/cartRouter.js'
import orderRouter from './routes/orderRoute.js'

dotenv.config();
// const env=require(".env")
// App config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// Middlewares
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRoute)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.send('API Working')
})

app.listen(port, () => console.log('Server started on PORT : ' + port))