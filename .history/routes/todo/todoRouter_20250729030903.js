import express from "express";
import {index} from "../controller/index.js"; 
import {register, todoList, todo, modify, deleteTodo} from "../../controller/todoController.js";

const todoRouter = express.Router();


//등록
todoRouter.post("/register", register);

//전체조회
todoRouter.get("/todo-list", todoList);

//1개조회
todoRouter.get("/todo", todo);

//수정
todoRouter.put("/modify", modify);

//삭제
todoRouter.delete("/delete", deleteTodo);


export default todoRouter;