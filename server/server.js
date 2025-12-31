import express from "express"
import cors from "cors"
import connectDB from './config/db.js'

// const contactRoutes=require('./routes/contactRoutes')
// const scheduleCallRoute=require('./routes/scheduleCallRoute')
import dotenv from "dotenv"
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001



//connect db
connectDB();

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static("public")) // Serve your HTML/CSS/JS files


// Routes
// app.use("/api/contact", contactRoutes);
// app.use("/meeting",scheduleCallRoute);

app.use("/api/auth", (await import("./routes/auth.routes.js")).default);
app.use("/api/plans", (await import("./routes/plan.routes.js")).default);
app.use("/api/subscription", (await import("./routes/subscription.routes.js")).default);
app.use("/api/admin", (await import("./routes/admin.routes.js")).default);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
