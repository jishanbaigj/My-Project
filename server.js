const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.static("public"));
app.use(express.json());

app.post("/save", (req, res) => {

    const filePath = path.join(__dirname, "data.json");

    let data = [];

    if (fs.existsSync(filePath)) {
        data = JSON.parse(fs.readFileSync(filePath));
    }

    data.push(req.body);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 4));

    res.send("Data Saved Successfully");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});