import express from "express";
import {index} from "../controller/index.js"; 

const todoRouter = express.Router();


//등록
todoRouter.post("/register", index);

//전체조회
todoRouter.get("/todo-list", index);

//1개조회
todoRouter.get("/todo", index);

//수정
todoRouter.put("/modify", index);

//삭제
todoRouter.delete("/delete", index);


export default todoRouter;