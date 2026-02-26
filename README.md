🌟 Live Features

🔐 Authentication
Login validation (username: testuser, password: Test123)
Protected routes
Logout functionality

📊 Employee Dashboard
Real-time data fetched from REST API
Bright animated employee cards
Search filter by employee name
Dashboard statistics:
Total Employees
Unique Cities
Highest Salary
Click on the card you can capture the photo

📈 Analytics
Bar Chart visualization (Top 10 salaries)
Interactive tooltips
Responsive design

🗺 Global Map
Dark themed interactive map
Employee city markers
Popup with employee details

📸 Camera Integration

Capture photo from webcam
Display captured image on result page

🎨 UI & UX

Animated gradient background
Glassmorphism panels
Framer Motion animations
Responsive layout
Modern bright card theme

🛠 Tech Stack

ReactJS (Vite)
React Router DOM
Axios
Recharts
React Leaflet
Framer Motion

Tailwind CSS

📂 Project Structure
src/
 ├── components/
 │    └── ProtectedRoute.jsx
 ├── pages/
 │    ├── Login.jsx
 │    ├── List.jsx
 │    ├── Details.jsx
 │    ├── PhotoResult.jsx
 │    ├── BarGraph.jsx
 │    └── MapView.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css

🔗 API Used
POST API:

https://backend.jotish.in/backend_dev/gettabledata.php

Request Body:

{
  "username": "test",
  "password": "123456"
}

The API returns employee data in 2D array format.

🚀 Installation & Setup
1️⃣ Clone Repository
git clone <your-repo-link>
cd react-assignment
2️⃣ Install Dependencies
npm install
3️⃣ Start Development Server
npm run dev

Visit:

http://localhost:5173