
const register = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("Hello Express!🤗");
}

const todoList = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("Hello Express!🤗");
}

const todo = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
}

const modify = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
}

const deleteTodo = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
}

export {register, todoList, todo, modify, deleteTodo};