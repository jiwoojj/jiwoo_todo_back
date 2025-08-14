import User from "../../models/userSchema.js";



//회원가입
export const registerUser = (req, res) => {
    res.status(200).json({message : "회원가입 완료!"});
};

//로그인
export const loginUser = (req, res) => {        
    res.status(200).json({message : "로그인 완료!"});
};
    
//회원정보 수정
export const modifyUser = (req, res) => {
    res.status(200).json({message : "회원정보 수정 완료!"});
};

//회원 탈퇴
export const removeUser = (req, res) => {
    res.status(200).json({message : "회원 탈퇴 완료!"});
};

//썸네일 이미지 변경    
export const modifyPicture = (req, res) => {
    res.status(200).json({message : "썸네일 이미지 변경 완료!"});
};