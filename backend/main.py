from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import schemas
from database import get_supabase

app = FastAPI(title="PawAdopt API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to PawAdopt API"}

# --- Pets Endpoints ---

@app.get("/pets", response_model=List[schemas.Pet])
async def get_pets(category: str = None):
    supabase = get_supabase()
    query = supabase.table("pets").select("*")
    if category and category != "all":
        query = query.eq("category", category)
    
    response = query.execute()
    return response.data

@app.get("/pets/{pet_id}", response_model=schemas.Pet)
async def get_pet(pet_id: str):
    supabase = get_supabase()
    response = supabase.table("pets").select("*").eq("id", pet_id).single().execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Pet not found")
    return response.data

@app.post("/pets", response_model=schemas.Pet)
async def create_pet(pet: schemas.PetCreate):
    supabase = get_supabase()
    response = supabase.table("pets").insert(pet.model_dump()).execute()
    return response.data[0]

# --- Messages Endpoints ---

@app.get("/messages", response_model=List[schemas.Message])
async def get_messages():
    supabase = get_supabase()
    response = supabase.table("messages").select("*").order("created_at", desc=True).execute()
    return response.data

# --- User Profile Endpoints ---

@app.get("/profile", response_model=schemas.UserProfile)
async def get_profile():
    supabase = get_supabase()
    # For demo purposes, we'll return the first profile found
    response = supabase.table("user_profile").select("*").limit(1).execute()
    if not response.data:
        # Create a default profile if none exists
        default_profile = {
            "name": "Alex",
            "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuBgCnsm7CsGtgpNNhk6Wg2c6lGzJ4s7INT3tPn3obHdleqv2C1DxFzdmtGcA45FXbNhEzhbbGQ1yIAr33n4-SMUTtICvOlbw8KZSt5cDIRAKFZSKZIPuVeS7dAvr1lRyXzqxZ_htPOen8uQvdFufnzeU2AIAz20cvXV0oAjGLZtcoaD_4Wi1NBxvDgXFtSmgG2bX5vn6MHGsiFLoERtVophuz3GPi8K953DWt0Nz-i9svdbrySluNo07KF_qruibBqDlFS8JTsw5zWv",
            "favorites_count": 12,
            "published_count": 5,
            "pending_count": 3
        }
        res = supabase.table("user_profile").insert(default_profile).execute()
        return res.data[0]
    return response.data[0]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
