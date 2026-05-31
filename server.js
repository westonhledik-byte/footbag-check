const express = require("express");
const fetch = require("node-fetch");
const cheerio = require("cheerio");

const app = express();
const PORT = 3000;

const URL = "https://worldfootbag.com/product/dirtbag-classic-3-pack-free-shipping/";

app.get("/check", async (req, res) => {
    try {
        const response = await fetch(URL);
        const html = await response.text();
        const $ = cheerio.load(html);

        const text = $("body").text();

        const patterns = [
            "Out of stock",
            "OUT OF STOCK",
            "Out Of Stock",
            "out of stock"
        ];

        const isOut = patterns.some(p => text.includes(p));

        res.json({
            product: URL,
            inStock: !isOut
        });

    } catch (err) {
        res.json({ error: "Failed to fetch product page", details: err.toString() });
    }
});

app.use(express.static("public"));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
