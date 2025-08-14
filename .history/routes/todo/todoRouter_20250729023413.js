import express from "express";
import {index} from "../controller/index.js"; 

const todoRouter = express.Router();

todoRouter.get("/", index);

export default todoRouter;