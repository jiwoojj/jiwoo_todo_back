import connect from "./connect/connect.js";
import express from "express";
import dotenv from "dotenv";


//1. db : DBMS 연결 설정
connect();

//2. 서버 생성
const app = express();
const PORT = 8000;

//3. 서버 실행
app.listen(8000, () => {
    console.log("Server is running on port 3000");
});