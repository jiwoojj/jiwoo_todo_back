import express from "express";

const rootRouter = express.Router();

rootRouter.get("/", (req, res) => {
    res.end("Hello Express!🤗");
});

export default rootRouter;