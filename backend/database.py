import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    # We'll allow it to be empty for now to avoid crashing, 
    # but actual calls will fail until the user provides them.
    supabase: Client = None
else:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def get_supabase():
    if supabase is None:
        raise Exception("Supabase credentials not found in .env file")
    return supabase
