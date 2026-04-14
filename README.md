✈ Flight Route Optimization System

A full-stack web application that computes and visualizes optimal flight routes using graph algorithms like Dijkstra, A*, and BFS, with real-time map animation.

🚀 Features
🔍 Find optimal routes based on:
Distance
Cost
Time
⚡ Real-time route computation (<1s)
🧠 Multiple algorithms:
Dijkstra (Best)
A* Search
BFS (Minimum Stops)
🗺️ Interactive map visualization using Leaflet
✈ Animated flight path with direction
📊 Compare results from different algorithms
🗂️ Search history stored in MySQL
🏗️ Tech Stack

Frontend

HTML, CSS, JavaScript
Leaflet.js (Map visualization)

Backend

Node.js + Express

Database

MySQL

Algorithm Engine

C++ (STL, Graph Algorithms)
🧠 Algorithms Used
Dijkstra Algorithm → Shortest path (distance/cost/time)
A* Algorithm → Optimized path search (heuristic-based)
BFS → Minimum number of stops
⚙️ System Architecture
Frontend (HTML/CSS/JS)
        ↓
Node.js (Express API)
        ↓
MySQL Database
        ↓
C++ Engine (Graph Algorithms)
📸 Key Functionalities
Input source & destination cities
Select optimization type
Fetch best route from backend
Display:
Route path
Cost/Distance/Time
Visualize route on map
Animate airplane along curved path
📊 Project Highlights
Handled graph dataset (10+ cities, 30+ routes)
Optimized computation using priority queues & adjacency list
Achieved O((V+E) log V) time complexity
Integrated C++ engine with Node.js backend
Built responsive UI with real-time visualization
🛠️ Setup Instructions
1. Clone Repository
git clone https://github.com/your-username/flight-route-optimizer.git
cd flight-route-optimizer
2. Install Backend Dependencies
npm install
3. Setup MySQL Database

Create database and tables:

CREATE TABLE flights (
    source VARCHAR(50),
    destination VARCHAR(50),
    distance INT,
    cost INT,
    time INT
);

CREATE TABLE search_history (
    source VARCHAR(50),
    destination VARCHAR(50),
    type VARCHAR(20),
    searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
4. Compile C++ Engine
g++ flight_engine.cpp -o flight_engine.exe
5. Run Server
node server.js
6. Open in Browser

Open index.html in your browser.

🎯 Future Improvements
🔹 Real A* heuristic using coordinates
🔹 Multi-route suggestions (Top 3 paths)
🔹 Dark mode UI
🔹 Flight data API integration
👨‍💻 Author

Aman
B.Tech Student | Aspiring Software Engineer (AI & Development)

⭐ If you like this project

Give it a ⭐ on GitHub and share feedback!
