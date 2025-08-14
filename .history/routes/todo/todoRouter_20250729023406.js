import express from "express";
import {index} from "../controller/index.js"; 

const rootRouter = express.Router();

rootRouter.get("/", index);

export default rootRouter;