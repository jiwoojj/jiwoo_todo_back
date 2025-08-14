import express from "express";
import {register, todoList, todo, modify, remove} from "../../controller/todo/todoController.js";

const todoRouter = express.Router();


//등록
//http://localhost:8000/todos/api/register
todoRouter.post("/register", register);

//전체조회
//http://localhost:8000/todos/api/todo-list
todoRouter.get("/todo-list", todoList);

//1개조회
//http://localhost:8000/todos/api/todo
todoRouter.get("/todo/:id", todo);

//수정
//http://localhost:8000/todos/api/modify
todoRouter.put("/modify/:id", modify);

//삭제
//http://localhost:8000/todos/api/delete
todoRouter.delete("/remove/:id", remove);


export default todoRouter;