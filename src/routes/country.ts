import { Router } from "express";
import { CountryModel } from "../models/Country.js";

const router = Router();

/**
 * @swagger
 * /api/country:
 *   post:
 *     summary: Create a new country
 *     tags: [Country]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *     responses:
 *       200:
 *         description: Country created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", async (req, res) => {
    const { name, code } = req.body;
    const existingName = await CountryModel.findOne({ name });
    if (existingName) {
        return res.status(400).json({
            res_code: 400,
            res_message: "country name already exists",
        });
    }

    const existingCode = await CountryModel.findOne({ code });
    if (existingCode) {
        return res.status(400).json({
            res_code: 400,
            res_message: "country code already exists",
        });

    }

    const country = await CountryModel.create({ name, code });
    const result = { id: country._id, name: country.name, code: country.code };
    res.status(201).json({
        res_code: 201,
        res_message: "success",
        res_result: result
    });
});

/**
 * @swagger
 * /api/country:
 *   get:
 *     summary: Get all countries
 *     tags: [Country]
 *     responses:
 *       200:
 *         description: List of countries
 *       400:
 *         description: Bad request
 */
router.get("/", async (req, res) => {
    const countries = await CountryModel.find();
    const result = countries.map(item => ({
        id: item._id,
        name: item.name,
        code: item.code
    }));

    res.status(200).json({
        res_code: 200,
        res_message: "success",
        res_total: result.length,
        res_result: result
    });
});

export default router;
