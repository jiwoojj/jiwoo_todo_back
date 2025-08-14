import Todo from "../../models/todoSchema.js";


export const register = async (req, res) => {
   const {title , isChecked} = req.body;

   const todo = {
    title : title,
    isChecked : isChecked,
   }

   await Todo.create(todo);

}

export const todoList = (req, res) => {

}

export const todo = (req, res) => {

}

export const modify = (req, res) => {

}

export const remove = (req, res) => {
   
}
