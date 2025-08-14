import express from "express";

const rootRouter = express.Router();

rootRouter.get("/", index);

export default rootRouter;