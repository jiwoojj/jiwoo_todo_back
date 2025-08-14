import User from "../../models/userSchema.js";



//회원가입
export const registerUser = (req, res) => {
    //1. 회원이 있는지 없는지
    //2. 만약 회원이 있다면 회원가입을 할 수 없다.
    //3. 만약 회원이 없다면 회원가입이 가능하다.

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