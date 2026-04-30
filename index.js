const express = require("express");

let app = express();
app.use(express.json());

let users1 = [];
const PORT = process.env.PORT || 3000;

app.get("/",(req,res,next)=>{
    res.json({
        success:true,
        message:"Welcome to my first backend server deployment"
    })
})

let isEmptyUsername = (req, res, next) => {
    let users = req.body;
    if (!(users.username)) {
        let err = new Error("username is empty");
        err.statusCode = 400;
        return next(err);
    }
    next();
}

let isEmptyPassword = (req, res, next) => {
    let users = req.body;
    if (!(users.password)) {
        let err = new Error("password is empty");
        err.statusCode = 400;
        return next(err);
    }
    next();
}
let validatePasswordLength = (req, res, next) => {
    let users = req.body;
    if (users.password.length < 6) {
        let err = new Error("password is less than 6 character");
        err.statusCode = 400;
        return next(err)
    }
    next();
}
let isUserExistRegister = (req, res, next) => {
    let users = req.body;
    for (let user of users1) {
        if (user.username === users.username) {
            let err = new Error("User already exist");
            err.statusCode = 403;
            return next(err);
        }
    }
    next();
}

let loginCheck=(req,res,next)=>{
    let users=req.body;
    for (let user of users1) {
        if (user.username === users.username) {
            if (user.password === users.password) {
                return next();
            } else {
                let err = new Error("Invalid Credentials");
                err.statusCode = 400;
                return next(err);
            }
        }
    }
    let err = new Error("User not Found");
                err.statusCode = 404;
                return next(err);
}




app.post("/register", isEmptyUsername, isEmptyPassword, validatePasswordLength, isUserExistRegister, (req, res, next) => {
    console.log(req.body);
    let users = req.body;
    users1.push(users);
    res.json({
        success: true,
        message: "registration successful"
    })
})

app.post("/login", isEmptyUsername, isEmptyPassword,loginCheck, (req, res, next) => {
    let loggedInUser = req.body;
    res.json({
        success:true,
        message:"Logined successfully"
    })
})

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || "Internal Server Error"
    })
})
app.listen(PORT, (err) => {
    console.log("The server is running on the port3030");
})