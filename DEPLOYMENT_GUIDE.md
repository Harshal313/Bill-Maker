# Shreya Enterprises Bill Maker - Deployment & Run Guide

## Project Overview
A full-stack bill management system for Bill Shreya Enterprises with:
- **Frontend**: React + Vite with Tailwind CSS
- **Backend**: FastAPI with MongoDB
- **Features**: Bill creation, preview, PDF export, and history management

---

## Prerequisites

### System Requirements
- **Node.js**: v18.0 or higher
- **Python**: 3.8 or higher
- **MongoDB**: 4.4 or higher (local or remote)

### Installation Verification
```bash
# Check Node.js version
node --version
npm --version

# Check Python version
python --version

# Check MongoDB (if installed locally)
mongod --version
```

---

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Create Python Virtual Environment
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables
- Copy `.env.example` to `.env`
- Update with your MongoDB connection details:
```env
MONGO_URI=mongodb://localhost:27017
DATABASE_NAME=bill_maker
HOST=0.0.0.0
PORT=8000
FRONTEND_URL=http://localhost:5173
```

### 5. Run Backend Server
```bash
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs` (Swagger UI)

---

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
- Copy `.env.example` to `.env`
- Update backend URL if needed:
```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

### 4. Run Development Server
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

---

## MongoDB Setup

### Option 1: Local MongoDB
```bash
# Start MongoDB service (Windows)
net start MongoDB

# Or macOS/Linux
brew services start mongodb-community
# Or
mongod
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a cluster and database
3. Get connection string
4. Update `MONGO_URI` in `.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/` | Health check |
| POST | `/api/bills` | Create new bill |
| GET | `/api/bills` | Get all bills |
| GET | `/api/bills/{bill_id}` | Get specific bill |
| PUT | `/api/bills/{bill_id}` | Update bill |

---

## Testing the Application

### 1. Check Backend Health
```bash
curl http://localhost:8000/api/
```

### 2. Create a Bill (via API)
```bash
curl -X POST http://localhost:8000/api/bills \
  -H "Content-Type: application/json" \
  -d '{
    "challan_no": "001",
    "customer_name": "John Doe",
    "city": "Mumbai",
    "date": "2024-01-01",
    "vehicle_number": "MH01AB1234",
    "net_fruit_kg": 100,
    "box_kg": 10,
    "leaf_kg": 5,
    "c_class_kg": 0,
    "seven_percent_kg": 0,
    "rate_per_kg": 50,
    "deduction_amount": 100,
    "template_mode": "classic"
  }'
```

### 3. Access Web Interface
- Open `http://localhost:5173` in your browser
- Create bills using the Bill Builder
- View saved bills in the Saved Bills section
- Download bills as PDF

---

## Production Deployment

### Backend (Production)
```bash
# Build
pip install -r requirements.txt

# Run with production server
gunicorn -w 4 -k uvicorn.workers.UvicornWorker server:app --bind 0.0.0.0:8000
```

### Frontend (Production Build)
```bash
# Build
npm run build

# Output in 'dist' folder - serve with static server
npm install -g serve
serve -s dist -l 5173
```

### Docker Deployment (Optional)

**Backend Dockerfile** (create in backend folder):
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Frontend Dockerfile** (create in frontend folder):
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## Troubleshooting

### Backend Issues
- **Port 8000 already in use**: Kill process or change PORT in `.env`
- **MongoDB connection error**: Check MONGO_URI in `.env` and MongoDB status
- **CORS errors**: Verify FRONTEND_URL in backend `.env`

### Frontend Issues
- **Blank page**: Check browser console for errors
- **API 404 errors**: Ensure backend is running and REACT_APP_BACKEND_URL is correct
- **Port 5173 already in use**: Use `npm run dev -- --port 5174`

### General
- **Clear cache**: Delete `node_modules`, `dist`, `.venv`, and reinstall
- **Check logs**: Monitor backend logs for detailed error messages

---

## Development Workflow

1. **Start Backend** (Terminal 1)
   ```bash
   cd backend
   .\venv\Scripts\activate  # or source venv/bin/activate
   uvicorn server:app --reload
   ```

2. **Start Frontend** (Terminal 2)
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access Application**
   - Web: `http://localhost:5173`
   - API Docs: `http://localhost:8000/docs`

4. **Development Tips**
   - Frontend hot-reloads on file changes
   - Backend auto-reloads with `--reload` flag
   - Check Network tab in browser DevTools for API calls
   - Use Swagger UI for testing API endpoints

---

## Shutdown

```bash
# Stop all services
# Ctrl+C in both terminal windows

# Deactivate Python virtual environment
deactivate
```

---

## Support & Issues

For issues or questions:
1. Check logs in both backend and frontend consoles
2. Verify all prerequisites are installed
3. Ensure environment variables are correctly set
4. Check MongoDB connection and collections exist
