import "dotenv/config"
import express from "express"
import cors from "cors"
import {connectDB} from "./config/db.js"
import {errorHandler, notFound} from "./middleware/errorHandler.js"


const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "").split(",").map(origin=>origin.trim()).filter(Boolean);

const corsOptions = {
    origin(origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        // allow any localhost origin
        if (origin.startsWith("http://localhost:")) return callback(null, true);
        // Allow requests from allowed origins
        if (allowedOrigins.includes(origin)) { return callback(null, true); }
        // Reject other origins
        callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"]

}

app.use(cors(corsOptions));
app.use(express.json());
app.use(cors(corsOptions));


app.get("api/health", (req, res) => {
    res.message("API is healthy").json({status: "ok"});
})

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    })
})