import {Router}  from "express";
import {StatusCodes} from "http-status-codes"

const router = Router();


router.get("/teste", (req, res) =>{
    res.send("olá");
})

router.post("/", (req, res) =>{

    console.log(req.body);
    return res.status(StatusCodes.ACCEPTED).json(req.body);
})


export {router};