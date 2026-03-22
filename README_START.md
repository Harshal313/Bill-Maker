# 🚀 Bill Maker - One Click Start

## Quick Start

### **Option 1: Double-Click (Easiest)**
1. Open file explorer: `e:\Bill Shreya Enterprises\`
2. **Double-click `start.bat`**
3. Wait 5-10 seconds
4. Application opens in browser automatically at `http://localhost:5174`

### **Option 2: PowerShell (More Robust)**
1. Right-click `start.ps1` → "Run with PowerShell"
2. If you get a security error, run PowerShell as admin and execute:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Then right-click `start.ps1` again

---

## What Happens When You Start

Both servers launch in separate windows:

1. **Backend Terminal** (Dark window)
   - FastAPI server running on `http://127.0.0.1:8000`
   - Connected to MongoDB at `localhost:27017`
   - Shows logs for all API requests

2. **Frontend Terminal** (Blue/Cyan window)
   - Vite dev server running on `http://localhost:5174`
   - Shows build logs and hot-reload updates

3. **Browser**
   - Opens automatically to `http://localhost:5174`
   - If not, open manually

---

## How to Use

### **Save a Bill**
1. Fill in the form (Challan No, Customer Name, etc.)
2. Click "Start Preview" to see the bill
3. Click "Save & Download"
4. PDF downloads + Bill saves to database

### **View Saved Bills**
1. Click "Saved Bills" tab
2. See all bills sorted by date
3. Click a bill to edit or view details

---

## Database Verification

**Check MongoDB Compass:**
1. Open MongoDB Compass
2. Connect to `localhost:27017`
3. Database: `bill_maker`
4. Collection: `bills`
5. You should see your saved bills there

---

## Troubleshooting

### **Port Already in Use**
If you see "Address already in use", kill existing processes:

**Batch File:**
```batch
taskkill /F /IM python.exe
taskkill /F /IM node.exe
```

**PowerShell:**
```powershell
Get-Process python -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### **MongoDB Connection Failed**
Ensure MongoDB is running:
- Check MongoDB Compass is connected
- Or run: `docker run -d -p 27017:27017 mongo` (if using Docker)

### **Frontend Shows Blank**
1. Check browser console (F12)
2. Ensure backend is running (check dark window)
3. Refresh browser (Ctrl+R)

### **PDF Download Not Working**
1. Check browser allows downloads
2. Try different browser if needed
3. Check browser console for errors

---

## Manual Start (If Batch Fails)

Open two PowerShell windows:

**Window 1 - Backend:**
```powershell
cd "e:\Bill Shreya Enterprises\backend"
.\.venv\Scripts\python.exe -m uvicorn server:app --host 127.0.0.1 --port 8000
```

**Window 2 - Frontend:**
```powershell
cd "e:\Bill Shreya Enterprises\frontend"
npm run dev
```

Then open: `http://localhost:5174`

---

## Stop the Application

1. Close the **Backend** terminal window (dark)
2. Close the **Frontend** terminal window (blue)

Both servers will shut down gracefully.

---

## Next Steps: Create .EXE

To create a standalone Windows executable:
1. See `BUILD_EXE.md`
2. Run PyInstaller to bundle everything
3. Create installer for distribution

---

**Happy Billing! 📋✨**
