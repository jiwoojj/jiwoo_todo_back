import connect from "./connect/connect.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import rootRouter from "./routes/rootRouter.js";


//1. db : DBMS 연결 설정
connect();

//2. 서버 생성
const app = express();
const port = 8000;

//3. 환경변수 설정
dotenv.config();

//cors 설정
//app.use()는 미들웨어로서 , 어떤 요청이든 지정된 로직보다 먼저 작업한다. 즉 전처리이다.
app.use(cors({
    origin: "http://localhost:8000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    // credentials: true,
}));

//body-parser 설정
app.use(bodyParser.json());

//extended: false 는 데이터를 파싱할 때 문자열로 파싱한다.
//extended: true 는 데이터를 파싱할 때 객체로 파싱한다.
app.use(bodyParser.urlencoded({extended: false}));
app.use((req, res, next) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    next()
});


//rootRouter 설정
app.use("/", rootRouter);

//server 실행
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});



// 4. 스키마 정의
// 5. controller 정의
// 6. router : 요청한 경로에 맞는 controller를 실행하도록 작성
// 7. utils : 추가적인 유틸함수 또는 중복되는 코드를 하나로 합치는 코드 작성
