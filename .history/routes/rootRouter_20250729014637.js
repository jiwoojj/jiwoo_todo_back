import express from "express";

const rootRouter = express.Router();

rootRouter.get("/", (req, res) => {
    res.end("Hello World");
});

export default rootRouter;