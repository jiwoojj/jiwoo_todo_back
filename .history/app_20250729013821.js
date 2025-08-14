import connect from "./connect/connect.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";

//1. db : DBMS 연결 설정
connect();

//2. 서버 생성
const app = express();
const PORT = 8000;

//3. 환경변수 설정
dotenv.config();

//cors 설정
