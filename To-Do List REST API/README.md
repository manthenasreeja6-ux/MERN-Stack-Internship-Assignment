# To-Do List REST API

## Project Description

The To-Do List REST API is a backend application developed using Node.js, Express.js, and MongoDB.

It allows users to manage their tasks by creating, viewing, updating, and deleting tasks. Task information is stored in a MongoDB database.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling tool.
- **Thunder Client / Postman** – API testing tools.
- **dotenv** – Environment variable management.

## Project Structure

```text
Week2-Assignment/
│
├── config/
│   └── db.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Features

- Create a new task.
- View all tasks.
- Update an existing task.
- Delete a task.
- Store task information in MongoDB.
- Handle API requests and responses using Express.js.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd Week2-Assignment
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string.

**Important:** Do not upload your `.env` file or database credentials to GitHub.

### 5. Start the Server

```bash
node server.js
```

The server will run at:

```text
http://localhost:5000
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api/tasks
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Data Format

Example JSON request:

```json
{
  "title": "Learn MongoDB",
  "description": "Complete the Week 2 internship assignment"
}
```

Example task response:

```json
{
  "_id": "example_task_id",
  "title": "Learn MongoDB",
  "description": "Complete the Week 2 internship assignment",
  "completed": false
}
```

## Testing

The API can be tested using:

- Thunder Client (VS Code extension)
- Postman

Send HTTP requests to the API endpoints and check the response status and returned JSON data.

## Database

MongoDB is used to store task details.

Each task contains:

- `title` – Name of the task.
- `description` – Details about the task.
- `completed` – Indicates whether the task is completed.
- `createdAt` – Task creation date and time.
- `updatedAt` – Last updated date and time.

## Author

Developed as part of the MERN Stack Internship – Week 2 Assignment.
