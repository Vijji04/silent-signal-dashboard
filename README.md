# Emergency Response Dashboard

An AI-powered emergency response classification and management system built with Next.js, TypeScript, Tailwind CSS, and Gemma 3N.

## Features

- **Real-time Emergency Classification**: Uses Gemma 3N to automatically classify emergency situations
- **Category-based Organization**: Organizes emergencies into Food Supplies, First Aid, and Trapped categories
- **Priority-based Sorting**: Automatically assigns and sorts by priority (High, Medium, Low)
- **Location Tracking**: Captures and displays GPS coordinates for each emergency
- **Modern Dashboard**: Clean, responsive interface with real-time updates

## System Architecture

### Frontend (Next.js + TypeScript + Tailwind)

- **Dashboard**: Main interface with sidebar navigation and emergency list
- **Emergency Form**: Submit new emergency reports with location and description
- **Emergency List**: Table view with priority, location, and message columns
- **Real-time Updates**: Automatic refresh when new emergencies are submitted

### Backend (Node.js + Express)

- **Gemma 3N Integration**: AI-powered emergency classification
- **JSON Data Storage**: Persistent storage of emergency data
- **RESTful API**: Endpoints for submitting and retrieving emergencies
- **Category Filtering**: Filter emergencies by category

## API Endpoints

### POST `/emergencies`

Submit a new emergency report.

**Request Body:**

```json
{
  "message": "Emergency description",
  "location": {
    "latitude": 40.7128,
    "longitude": -74.006
  }
}
```

**Response:**

```json
{
  "success": true,
  "emergency": {
    "id": "unique_id",
    "title": "AI-generated title",
    "priority": "high|medium|low",
    "category": "food-supplies|first-aid|trapped",
    "message": "Detailed description",
    "location": {
      "latitude": 40.7128,
      "longitude": -74.006
    },
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```

### GET `/emergencies`

Retrieve all emergencies, optionally filtered by category.

**Query Parameters:**

- `category` (optional): Filter by category ("food-supplies", "first-aid", "trapped", "all")

## Gemma 3N Prompt

The system uses a carefully crafted prompt to classify emergencies:

```
You are an emergency response AI assistant. Your task is to classify emergency situations and provide structured data.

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

Emergency message: [USER_MESSAGE]

Respond with only valid JSON:
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- Ollama with Gemma 3N model installed

### Backend Setup

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:3000`

### Ollama Setup

1. Install Ollama: https://ollama.ai/
2. Pull the Gemma 3N model:
   ```bash
   ollama pull gemma3n:e2b
   ```
3. Start Ollama:
   ```bash
   ollama serve
   ```

## Usage

1. **Submit Emergency**: Use the form at the top of the dashboard to submit new emergency reports
2. **View Emergencies**: Browse all emergencies or filter by category using the sidebar
3. **Real-time Updates**: The dashboard automatically refreshes when new emergencies are submitted
4. **Priority Sorting**: Emergencies are automatically sorted by priority (High → Medium → Low)

## Data Structure

Emergency data is stored in `server/emergencies.json`:

```json
{
  "emergencies": [
    {
      "id": "unique_id",
      "title": "Emergency Title",
      "priority": "high|medium|low",
      "category": "food-supplies|first-aid|trapped",
      "message": "Detailed description",
      "location": {
        "latitude": 40.7128,
        "longitude": -74.006
      },
      "timestamp": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

## Technologies Used

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, fs.promises
- **AI**: Gemma 3N via Ollama
- **Data Storage**: JSON file system
- **Styling**: Tailwind CSS with responsive design

## Development

The system is designed to be easily extensible:

- Add new emergency categories in the sidebar
- Modify the Gemma prompt for different classification criteria
- Extend the data structure for additional fields
- Add authentication and user management
- Integrate with external emergency response systems
