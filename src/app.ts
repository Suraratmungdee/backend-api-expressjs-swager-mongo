import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import morgan from "morgan";
import { type Request, type Response, type NextFunction } from "express";

import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import countryRoutes from "./routes/country.js";
import userRoutes from "./routes/user.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Swagger config
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Backend",
            version: "1.0.0",
        },
        servers: [
            { url: "http://localhost:4000" }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/country", countryRoutes);
app.use("/api/users", userRoutes);

// Connect DB
connectDB();

export default app;
