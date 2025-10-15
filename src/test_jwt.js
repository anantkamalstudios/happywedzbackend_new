// test_jwt.js
const jwt = require('jsonwebtoken');

const token = "<paste_token_here>";
const secret = "mySuperSecretKey123"; // your JWT_SECRET

try {
    const decoded = jwt.verify(token, secret);
    console.log("Decoded:", decoded);
} catch (err) {
    console.error(err.message);
}
