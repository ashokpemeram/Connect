const limiter = require("express-rate-limit")

const LoginLimiter = limiter.rateLimit({
    windowMs: 15*60*1000,
    max: 5,
    message:"Too many Login attempts, try again after some time"
})

module.exports = LoginLimiter