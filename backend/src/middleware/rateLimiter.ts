import rateLimit from "express-rate-limit";


export const apiLimiter = rateLimit({
    windowMs:15 * 60 * 1000,//15 min.
    max:500, //max req. per IP
    standardHeaders:true,
    legacyHeaders:true,
    message:{
        message:"Too many requests.Please try again later"
    }
})

export const authLimiter = rateLimit({
    windowMs:15*60*1000,
    max:20,
    message:{
        message:"Too many attempts.Please try later"
    }
})

export const bidLimiter = rateLimit({
    windowMs:1000,
    max:5,
    message:{
        message:"Too many bids.Slow down"
    }
})