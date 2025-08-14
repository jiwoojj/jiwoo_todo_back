import Todo from "../models/todoSchema.js";


export const register = async (req, res) => {
   const {title , isChecked} = req.body;

   const todo = {
    title : title,
    isChecked : isChecked,
   }

   try {
    await Todo.create(todo);
    res.status(201).json({message : "등록 완료!"});
   } catch (error) {
    console.error(`todoController.register error : ${error}`);
    res.status(500).json({message : "등록 실패!"});
   }

}

export const todoList = (req, res) => {

}

export const todo = (req, res) => {

}

export const modify = (req, res) => {

}

export const remove = (req, res) => {
   
}
