import express from "express";
import {index} from "../controller/index.js"; 

const todoRouter = express.Router();


//등록
todoRouter.post("/", index);



//전체조회
//1개조회
//수정
//삭제



export default todoRouter;