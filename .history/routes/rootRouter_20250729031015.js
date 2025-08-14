import express from "express";
import {index} from "../controller/index.js"; 
import todoRouter from "./todo/todoRouter.js";

const rootRouter = express.Router();

rootRouter.get("/", index);
rootRouter.use("/todos/api", todoRouter);

export default rootRouter;