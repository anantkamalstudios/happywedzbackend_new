const express = require("express");
const app = express();
const db = require('./models');

app.use(express.json());

app.post("/api/auth/register", (req, res) => {
    res.json({
        message: "✅ Server is working",
        body: req.body
    });
});
// or your renamed file

db.sequelize.sync({ alter: true })
    .then(() => console.log('✅ Database & tables are ready!'))
    .catch(err => console.error(err));


app.listen(4000, () => {
    console.log("🚀 Server running at http://localhost:4000");
});
