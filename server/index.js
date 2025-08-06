const express = require("express");
const app = express();
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const PORT = 3001;
app.use(cors());
app.use(express.json());

// Path to the emergencies JSON file
const EMERGENCIES_FILE = path.join(__dirname, "emergencies.json");

// Read emergencies from JSON file
async function readEmergencies() {
  try {
    const data = await fs.readFile(EMERGENCIES_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, create it with empty structure
    const initialData = { emergencies: [] };
    await fs.writeFile(EMERGENCIES_FILE, JSON.stringify(initialData, null, 2));
    return initialData;
  }
}

// Write emergencies to JSON file
async function writeEmergencies(data) {
  await fs.writeFile(EMERGENCIES_FILE, JSON.stringify(data, null, 2));
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Gemma prompt for emergency classification
const GEMMA_PROMPT = `You are an emergency response AI assistant. Your task is to classify emergency situations and provide structured data.

Given an emergency message, analyze it and return a JSON response with the following structure:
{
  "title": "Brief descriptive title",
  "priority": "high|medium|low",
  "category": "food-supplies|first-aid|trapped",
  "message": "Detailed description of the emergency"
}

Priority levels:
- high: Life-threatening, immediate response needed
- medium: Urgent but not life-threatening
- low: Minor issues that can wait

Categories:
- food-supplies: Food, water, nutrition related emergencies
- first-aid: Medical, health, injury related emergencies  
- trapped: People stuck, trapped, or unable to move

Emergency message: `;

// Classify emergency using Gemma
async function classifyEmergency(userMessage, location) {
  try {
    console.log("Classifying emergency with Gemma...");

    const fullPrompt =
      GEMMA_PROMPT + userMessage + "\n\nRespond with only valid JSON:";

    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gemma3n:e2b",
        prompt: fullPrompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Gemma response:", data.response);

    // Parse the JSON response from Gemma
    const classification = JSON.parse(data.response);

    return {
      id: generateId(),
      title: classification.title,
      priority: classification.priority,
      category: classification.category,
      message: classification.message,
      location: location,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error classifying emergency:", error);
    throw error;
  }
}

// POST endpoint to submit new emergency
app.post("/emergencies", async (req, res) => {
  try {
    const { message, location } = req.body;

    if (!message || !location) {
      return res.status(400).json({
        error: "Message and location are required",
      });
    }

    // Classify the emergency using Gemma
    const emergency = await classifyEmergency(message, location);

    // Read current emergencies
    const data = await readEmergencies();

    // Add new emergency
    data.emergencies.push(emergency);

    // Write back to file
    await writeEmergencies(data);

    res.json({
      success: true,
      emergency: emergency,
    });
  } catch (error) {
    console.error("Error creating emergency:", error);
    res.status(500).json({
      error: "Error processing emergency",
      details: error.message,
    });
  }
});

// GET endpoint to retrieve emergencies
app.get("/emergencies", async (req, res) => {
  try {
    const { category } = req.query;
    const data = await readEmergencies();

    let emergencies = data.emergencies;

    // Filter by category if specified
    if (category && category !== "all") {
      emergencies = emergencies.filter(
        (emergency) => emergency.category === category
      );
    }

    // Sort by priority (high first) and timestamp (newest first)
    emergencies.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff =
        priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.timestamp) - new Date(a.timestamp);
    });

    res.json(emergencies);
  } catch (error) {
    console.error("Error fetching emergencies:", error);
    res.status(500).json({
      error: "Error fetching emergencies",
      details: error.message,
    });
  }
});

// Test endpoint for Gemma
app.post("/ask-gemma", async (req, res) => {
  const userMessage =
    req.body.message || "Hi Gemma are you there? What is the color of the sun?";

  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gemma3n:e2b",
        prompt: userMessage,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    res.json({ reply: data.response });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Error talking to Gemma" });
  }
});

app.get("/", (req, res) => {
  res.send("Emergency Response API Server");
});

app.get("/test", (req, res) => {
  res.sendFile(__dirname + "/test.html");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
