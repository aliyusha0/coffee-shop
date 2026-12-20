const express = require('express');
const router = express.Router();

const images = [
    "images/coffeinya.jpe",
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg"
];

// Get gallery images
router.get('/', (req, res) => {
    res.json({
        images: images
    });
});

module.exports = router;