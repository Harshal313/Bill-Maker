from fastapi import FastAPI, APIRouter, HTTPException
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Literal
import uuid
from datetime import datetime, timezone

# Load environment variables
load_dotenv()

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# MongoDB connection
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "bill_maker")

client = AsyncIOMotorClient(MONGO_URI)
db = client[DATABASE_NAME]

# Lifespan context manager
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Bill API starting up...")
    logger.info(f"Connecting to MongoDB at {MONGO_URI}")
    try:
        await db.command("ping")
        logger.info("MongoDB connection established")
    except Exception as e:
        logger.error(f"MongoDB connection failed: {e}")
    yield
    # Shutdown
    logger.info("Bill API shutting down...")
    client.close()
    logger.info("MongoDB connection closed")

# Initialize FastAPI app with lifespan
app = FastAPI(
    title="Bill API",
    description="API for bill management system",
    version="1.0.0",
    lifespan=lifespan
)

# Create router
api_router = APIRouter(prefix="/api", tags=["bills"])

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BillBase(BaseModel):
    challan_no: str = Field(min_length=1, max_length=30)
    customer_name: str = Field(min_length=1, max_length=120)
    city: str = Field(default="", max_length=120)
    date: str = Field(min_length=8, max_length=20)
    vehicle_number: str = Field(min_length=1, max_length=30)
    net_fruit_kg: float = Field(ge=0)
    box_kg: float = Field(default=0, ge=0)
    leaf_kg: float = Field(default=0, ge=0)
    c_class_kg: float = Field(default=0, ge=0)
    seven_percent_kg: float = Field(default=0, ge=0)
    rate_per_kg: float = Field(ge=0)
    deduction_amount: float = Field(default=0, ge=0)
    template_mode: Literal["classic", "modern"] = "classic"


class BillCreate(BillBase):
    pass


class BillUpdate(BillBase):
    pass


class Bill(BillBase):
    model_config = ConfigDict(extra="ignore")

    id: str
    subtotal_kg: float
    total_kg: float
    gross_amount: float
    total_amount: float
    created_at: datetime
    updated_at: datetime


def round_to_two(value: float) -> float:
    return round(float(value), 2)


def get_bill_calculations(payload: BillBase) -> dict:
    subtotal_kg = max(round_to_two(payload.net_fruit_kg - payload.box_kg - payload.leaf_kg), 0)
    total_kg = round_to_two(subtotal_kg + payload.c_class_kg + payload.seven_percent_kg)
    gross_amount = round_to_two(total_kg * payload.rate_per_kg)
    total_amount = max(round_to_two(gross_amount - payload.deduction_amount), 0)

    return {
        "subtotal_kg": subtotal_kg,
        "total_kg": total_kg,
        "gross_amount": gross_amount,
        "total_amount": total_amount,
    }

@api_router.get("/")
async def root():
    return {"message": "Bill API is running"}

@api_router.post("/bills", response_model=Bill)
async def create_bill(input_data: BillCreate):
    now_iso = datetime.now(timezone.utc).isoformat()
    calculations = get_bill_calculations(input_data)

    bill_doc = {
        "id": str(uuid.uuid4()),
        **input_data.model_dump(),
        **calculations,
        "created_at": now_iso,
        "updated_at": now_iso,
    }

    bill_doc_to_store = bill_doc.copy()
    await db.bills.insert_one(bill_doc_to_store)
    return bill_doc


@api_router.get("/bills")
async def get_bills():
    bills = await db.bills.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return bills


@api_router.get("/bills/{bill_id}", response_model=Bill)
async def get_bill(bill_id: str):
    bill = await db.bills.find_one({"id": bill_id}, {"_id": 0})
    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")
    return bill


@api_router.put("/bills/{bill_id}", response_model=Bill)
async def update_bill(bill_id: str, input_data: BillUpdate):
    existing = await db.bills.find_one({"id": bill_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Bill not found")

    calculations = get_bill_calculations(input_data)
    updated_data = {
        **input_data.model_dump(),
        **calculations,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }

    await db.bills.update_one({"id": bill_id}, {"$set": updated_data})
    updated_bill = await db.bills.find_one({"id": bill_id}, {"_id": 0})
    return updated_bill

# Include router in app
app.include_router(api_router)

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Bill API is running",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)