import jwt from 'jsonwebtoken';

const adminAuth = async (req,resizeBy,next) => {
    try {
        const {token} = req.headers
        console.log("received Token is ",token)
        if (!token){
            return res.json({success:false,message:"Not Autherized Login Again"})
        }
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Not Autherized Login Again"})
        }
        req.user =  token_decode;
        next()
    } catch (error) {
        console.log("error in adminAuth in adminAuth.js ",error);

    res.json({ success: false, message: error.message });
    }
}

export default adminAuth