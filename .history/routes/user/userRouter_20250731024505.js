import express from "express";

const userRouter = express.Router();

//회원가입
//http://localhost:8000/users/api/register
userRouter.post("/register", register); //회원가입

//로그인
//http://localhost:8000/users/api/login
userRouter.post("/login", login); //로그인  

//회원정보 수정
//http://localhost:8000/users/api/update
userRouter.put("/update", update); //회원정보 수정

//회원 탈퇴
//http://localhost:8000/users/api/delete
userRouter.delete("/delete", delete); //회원 탈퇴

//썸네일 이미지 변경
//http://localhost:8000/users/api/update-thumbnail
userRouter.put("/update-thumbnail", updateThumbnail); //썸네일 이미지 변경

export default userRouter;