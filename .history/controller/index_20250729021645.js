const index = (req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("Hello Express!🤗");
}

export default index;