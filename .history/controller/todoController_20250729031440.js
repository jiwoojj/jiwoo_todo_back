
const register = (req, res) => {
    console.log("register 요청 들어왔음!");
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

const remove = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
}

export {register, todoList, todo, modify, remove};