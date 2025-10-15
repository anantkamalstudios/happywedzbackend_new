const express = require("express");
const router = express.Router();
const userfetchController = require("../controllers/userfetchController");


router.get("/userfetch", userfetchController.copyUsers);

module.exports = router;
