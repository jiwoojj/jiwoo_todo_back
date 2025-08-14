import Todo from "../models/todoSchema.js";

//등록
export const register = async (req, res) => {
    //요청 데이터 가져오기
   const {title , isChecked} = req.body;

   //할일 데이터 생성
   const todo = {
    title : title,
    isChecked : isChecked,
   }

   //할일 데이터 DB에 추가
   try {
    await Todo.create(todo);
    res.status(201).json({message : "등록 완료!"});
   } catch (error) {
    console.error(`todoController.register : ${error}`);
    res.status(500).json({message : "등록 실패!"});
   }
}

//전체조회
export const todoList = async (req, res) => {

    //할일 데이터 조회
    try {
        const todoList = await Todo.find();
        res.status(200).json({
            message : "조회 완료!",
            todoList : todoList,
        });
    } catch (error) {
        console.error(`todoController.todoList : ${error}`);
        res.status(500).json({message : "조회 실패!"});
    }

}

//1개조회
export const todo = async (req, res) => {
    const todoId = req.params.id;

    // console.log(foundTodo);
    try {
        const foundTodo = await Todo.findOne({_id : todoId});
        res.status(200).json({
            message : "조회 완료!",
            todo : foundTodo,
        });
    } catch (error) {
        console.error(`todoController.todo : ${error}`);
        res.status(500).json({message : "조회 실패!"});
    }

}

//수정
export const modify = async (req, res) => {
    const todoId = req.params.id;
    const {title, isChecked} = req.body;

    try {
        const foundTodo = await Todo.findOne({_id : todoId});
        if(!foundTodo){
            return res.status(404).json({message : "할일을 찾을 수 없습니다."});
        }

        foundTodo.title = title;
        foundTodo.isChecked = isChecked;
        await foundTodo.save();
        res.status(200).json({message : "수정 완료!"});
    } catch (error) {
        console.error(`todoController.modify : ${error}`);
        res.status(500).json({message : "수정 실패!"});
    }

}

//삭제
export const remove = async (req, res) => {
    const todoId = req.params.id;

    try {
        await Todo.deleteOne({_id : todoId});
        res.status(200).json({message : "삭제 완료!"});
    } catch (error) {
        console.error(`todoController.remove : ${error}`);
        res.status(500).json({message : "삭제 실패!"});
    }
}
