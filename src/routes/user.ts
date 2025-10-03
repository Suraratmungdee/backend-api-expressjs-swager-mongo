import { Router } from "express";
import { UserModel } from "../models/User.js";
import { Country } from "../models/Country.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all registered users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 res_code:
 *                   type: integer
 *                   example: 200
 *                 res_message:
 *                   type: string
 *                   example: success
 *                 res_result:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       email:
 *                         type: string
 *                       country:
 *                         type: string
 *       401:
 *         description: Unauthorized
 */
router.get("/", authMiddleware, async (req, res) => {
    const users = await UserModel.find().populate("country");
    const result = users.map(user => ({
        id: user._id,
        name: user.name,
        email: user.email,
        country: user.country ? (user.country as Country).name : ''
    }));
    res.json({
        res_code: 200,
        res_message: "success",
        res_result: result
    });
});

export default router;
