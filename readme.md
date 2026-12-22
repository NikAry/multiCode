# multiCode

multiCode is a collaborative workspace for students and professionals to work on projects together. It brings code editing, real-time calling, and code-focused discussion into one platform so teams can build software and talk through any particular piece of code without switching between tools.

## What multiCode Provides

- **Collaborative code editing:** Work together on project files in a shared editor.
- **Live calling:** Discuss ideas, review changes, and solve problems in real time.
- **Code-focused conversations:** Talk about specific lines, functions, or design decisions.
- **Team-friendly projects:** Give students and professionals a shared place to learn, build, and review code.

## Project Structure

```text
multiCode/
├── frontend/   # Next.js web application
└── backend/    # FastAPI service
```

The frontend provides the user interface and collaborative editing experience. The backend exposes APIs for application data and integrations.

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10 or newer

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

### Run the Backend

Create and activate a virtual environment, then install and start the API:

```bash
cd backend
python -m venv .venv
```

Activate the environment:

```bash
# Windows PowerShell
.venv\Scripts\Activate.ps1

# macOS/Linux
source .venv/bin/activate
```

Install dependencies and run the server:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API is available at `http://localhost:8000`, with a health check at `http://localhost:8000/health`.

## Development Status

The repository currently contains the frontend and backend scaffolding. Collaborative editing, calling, and code discussion features are planned for future development.

## Contributing

Contributions are welcome. Before submitting changes:

1. Create a branch for your work.
2. Keep frontend and backend changes focused.
3. Test the affected application before opening a pull request.
