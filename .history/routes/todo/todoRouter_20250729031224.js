import express from "express";
import {register, todoList, todo, modify, deleteTodo} from "../../controller/todoController.js";

const todoRouter = express.Router();


//등록
//http://localhost:8000/todos/api/register
todoRouter.post("/register", register);

//전체조회
//http://localhost:8000/todos/api/todo-list
todoRouter.get("/todo-list", todoList);

//1개조회
//http://localhost:8000/todos/api/todo
todoRouter.get("/todo", todo);

//수정
//http://localhost:8000/todos/api/modify
todoRouter.put("/modify", modify);

//삭제
//http://localhost:8000/todos/api/delete
todoRouter.delete("/delete", deleteTodo);


export default todoRouter;