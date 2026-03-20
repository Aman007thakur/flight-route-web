const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
app.use(cors());

const db = require("./db");
const fs = require("fs");

app.get("/route", (req, res) => {

    const { src, dest, type } = req.query;

    const enginePath = path.join(__dirname, "../engine/flight_engine.exe");


    db.query("SELECT * FROM flights", (err, rows) => {

        if (err) {
            res.json({ error: "Database error" });
            return;
        }


        let fileData = "";

        rows.forEach(r => {
            fileData += `${r.source} ${r.destination} ${r.distance} ${r.cost} ${r.time}\n`;
        });

        

        const filePath = path.join(__dirname, "../routes.txt");

        fs.writeFileSync(filePath, fileData);


    exec(`"${enginePath}" ${src} ${dest} ${type}`, (error, stdout, stderr) => {

    if (error) {
        res.json({ error: error.message });
        return;
    }

    
    const insertQuery = `
        INSERT INTO search_history (source, destination, type)
        VALUES (?, ?, ?)
    `;

    db.query(insertQuery, [src, dest, type], (err) => {
        if (err) {
            console.log("History insert error:", err);
        }
    });

    res.json({ result: stdout });

});

    });

});
app.get("/history", (req, res) => {

    db.query(
        "SELECT * FROM search_history ORDER BY searched_at DESC LIMIT 10",
        (err, rows) => {

            if (err) {
                res.json({ error: "Error fetching history" });
                return;
            }

            res.json(rows);
        }
    );

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
