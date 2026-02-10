const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 3000;

/* -------------------- CORS (CRITICAL) -------------------- */
app.use(cors({
  origin: "*",           // allow any frontend (app, browser, file)
  methods: ["GET", "POST"],
}));

/* -------------------- STATIC FILES -------------------- */
// serve index.html & hospital.html
app.use(express.static(path.join(__dirname, "public")));

// serve uploaded PDFs
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* -------------------- MULTER SETUP -------------------- */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

/* -------------------- DATA STORE -------------------- */
let latestEmergency = null;

/* -------------------- API: RECEIVE EMERGENCY -------------------- */
app.post("/api/emergency", upload.single("reportPDF"), (req, res) => {
  const { lat, lng } = req.body;

  if (!lat || !lng) {
    return res.status(400).json({ error: "lat or lng missing" });
  }

  latestEmergency = {
    patientLat: Number(lat),
    patientLng: Number(lng),
    reportPDF: req.file ? req.file.filename : null,
    time: new Date().toISOString()
  };

  console.log("🚨 Emergency received:", latestEmergency);
  res.json({ success: true });
});

/* -------------------- API: FETCH EMERGENCY -------------------- */
app.get("/api/emergency", (req, res) => {
  if (!latestEmergency) {
    return res.json(null);   // IMPORTANT: return null, not message
  }
  res.json(latestEmergency);
});

/* -------------------- START SERVER -------------------- */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
});
