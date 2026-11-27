
const { nanoid } = require("nanoid");
const Url = require("../models/Url");
const isValidUrl = require("../utils/validateUrl");

// Create a shortened URL
const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        message: "Please provide a URL"
      });
    }

    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({
        message: "Please provide a valid HTTP or HTTPS URL"
      });
    }

    // Generate a unique short code
    let shortCode;
    let exists = true;

    while (exists) {
      shortCode = nanoid(7);
      exists = await Url.exists({ shortCode });
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode
    });

    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    return res.status(201).json({
      message: "Short URL created successfully",
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl,
      clicks: newUrl.clicks,
      createdAt: newUrl.createdAt
    });

  } catch (error) {
    console.error("Shorten URL error:", error);

    return res.status(500).json({
      message: "Server error while shortening URL"
    });
  }
};

// Get all URLs
const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });

    const result = urls.map((url) => ({
      ...url.toObject(),
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`
    }));

    res.status(200).json(result);

  } catch (error) {
    console.error("Fetch URLs error:", error);

    res.status(500).json({
      message: "Unable to fetch URLs"
    });
  }
};

// Get URL details
const getUrlByCode = async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.code
    });

    if (!url) {
      return res.status(404).json({
        message: "Short URL not found"
      });
    }

    res.status(200).json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt
    });

  } catch (error) {
    console.error("Get URL error:", error);

    res.status(500).json({
      message: "Unable to retrieve URL"
    });
  }
};

// Delete URL
const deleteUrl = async (req, res) => {
  try {
    const deletedUrl = await Url.findOneAndDelete({
      shortCode: req.params.code
    });

    if (!deletedUrl) {
      return res.status(404).json({
        message: "Short URL not found"
      });
    }

    res.status(200).json({
      message: "URL deleted successfully"
    });

  } catch (error) {
    console.error("Delete URL error:", error);

    res.status(500).json({
      message: "Unable to delete URL"
    });
  }
};

// Redirect and track clicks

const redirectUrl = async (req, res) => {
  try {
    const code = req.params.code;

    console.log("\n--- REDIRECT DEBUG ---");
    console.log("Requested short code:", code);
    console.log("Connected database:", Url.db.name);
    console.log("Connected collection:", Url.collection.name);

    const existingUrl = await Url.findOne({
      shortCode: code
    });

    console.log("Matching document:", existingUrl);

    if (!existingUrl) {
      return res.status(404).send("Short URL not found");
    }

    existingUrl.clicks += 1;
    await existingUrl.save();

    return res.redirect(302, existingUrl.originalUrl);

  } catch (error) {
    console.error("Redirect error:", error);
    return res.status(500).send("Server error");
  }
};


module.exports = {
  shortenUrl,
  getAllUrls,
  getUrlByCode,
  deleteUrl,
  redirectUrl
};
