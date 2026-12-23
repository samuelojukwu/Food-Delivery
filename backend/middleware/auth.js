import jwt from "jsonwebtoken"

const authMiddleware = async (req,res,next)=>{
    console.log(req.headers);
    const {token} = req.headers;
    console.log("Token:", token);
    
    if(!token) {
        return res.json({success:false, message:"Not Authorised Login Again"})
        
    }
    try {
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        req.userId = token_decode.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
        
    }
    
}

export default authMiddleware;