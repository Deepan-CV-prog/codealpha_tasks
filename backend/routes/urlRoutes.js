
const express = require("express");

const {
  shortenUrl,
  getAllUrls,
  getUrlByCode,
  deleteUrl
} = require("../controllers/urlController");

const router = express.Router();

router.post("/shorten", shortenUrl);
router.get("/", getAllUrls);
router.get("/:code", getUrlByCode);
router.delete("/:code", deleteUrl);

module.exports = router;
