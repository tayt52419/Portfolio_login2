const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Server Running");
});

app.post("/register", (req, res) => {

    const { username, password } = req.body;

    const users = JSON.parse(
        fs.readFileSync("./users.json")
    );

    // ตรวจสอบชื่อซ้ำ
    const exists = users.find(user => user.username === username);

    if (exists) {
        return res.json({
            success: false,
            message: "ชื่อผู้ใช้นี้มีอยู่แล้ว"
        });
    }

    users.push({
        username,
        password
    });

    fs.writeFileSync(
        "./users.json",
        JSON.stringify(users, null, 4)
    );

    res.json({
        success: true
    });

});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const users = JSON.parse(
        fs.readFileSync("./users.json")
    );

    const user = users.find(u =>
        u.username === username &&
        u.password === password
    );

    if (user) {

        res.json({
            success: true,
            username: user.username
        });

    } else {

        res.json({
            success: false,
            message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"
        });

    }

});