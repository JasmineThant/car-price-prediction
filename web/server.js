const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_BASE_URL = process.env.API_BASE_URL || "http://127.0.0.1:8000";

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

async function getOptions() {
  const response = await axios.get(`${API_BASE_URL}/options`);
  return response.data;
}

app.get("/", async (req, res) => {
  try {
    const options = await getOptions();
    res.render("index", {
      options,
      prediction: null,
      formData: {},
      error: null,
    });
  } catch (err) {
    console.error("API connection error:", err.response?.data || err.message);
    res.render("index", {
      options: null,
      prediction: null,
      formData: {},
      error: "Cannot connect to the prediction API. Please start FastAPI first.",
    });
  }
});

app.post("/predict", async (req, res) => {
  const inputData = {
    Year: parseInt(req.body.Year, 10),
    Present_Price: parseFloat(req.body.Present_Price),
    Kms_Driven: parseInt(req.body.Kms_Driven, 10),
    Fuel_Type: parseInt(req.body.Fuel_Type, 10),
    Seller_Type: parseInt(req.body.Seller_Type, 10),
    Transmission: parseInt(req.body.Transmission, 10),
    Owner: parseInt(req.body.Owner, 10),
  };

  try {
    const [predictionResponse, options] = await Promise.all([
      axios.post(`${API_BASE_URL}/predict`, inputData),
      getOptions(),
    ]);

    res.render("index", {
      options,
      prediction: predictionResponse.data,
      formData: req.body,
      error: null,
    });
  } catch (err) {
    console.error("Prediction error:", err.response?.data || err.message);
    let options = null;
    try {
      options = await getOptions();
    } catch (_) {}

    res.render("index", {
      options,
      prediction: null,
      formData: req.body,
      error: "Prediction failed. Please check the input values and API server.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Web app running at http://localhost:${PORT}`);
  console.log(`Using API server: ${API_BASE_URL}`);
});
