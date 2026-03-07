const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
app.use(cors());

app.get("/route", (req, res) => {

    const { src, dest, type } = req.query;

    const enginePath = path.join(__dirname, "../engine/flight_engine.exe");

    exec(`"${enginePath}" ${src} ${dest} ${type}`, (error, stdout, stderr) => {

        if (error) {
            res.json({ error: error.message });
            return;
        }

        res.json({ result: stdout });
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});