import express from "express";

const userRouter = express.Router();

//회원가입
//로그인
//회원정보 수정
//회원 탈퇴
//썸네일 이미지 변경

userRouter.post("/register", register);

export default userRouter;