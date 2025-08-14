import User from "../../models/userSchema.js";



//회원가입
export const registerUser = async (req, res) => {
    //1. 회원이 있는지 없는지
   const foundUser = await User.findOne({email : req.body.email}).lean()

    //2. 만약 회원이 있다면 회원가입을 할 수 없다.
   if(foundUser){
    return res.status(409).json({
        registerStatus : false,
        message : `이미 존재하는 이메일입니다. (${foundUser.provider})`
    })
   }else{
    //3. 만약 회원이 없다면 회원가입이 가능하다.
    const {email, password, name, age, phone, picture, picturePath, provider} = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new User({email, password: hashedPassword, name, age, phone, picture, picturePath, provider})
    await newUser.save()
   }



    //3. 만약 회원이 없다면 회원가입이 가능하다.
    //4. 비밀번호 암호화(해시화)
    //5. 유저를 등록
    //6. 상태를 화면으로 보낸다.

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