import json
import os
from database import get_supabase

# Mock data from the frontend
pets = [
    {
        "name": "Milo", "breed": "英国短毛猫", "age": "2岁", "gender": "male", "distance": "2.4km",
        "location": "上海市 静安区", "tags": ["性格亲人", "已打疫苗", "适龄绝育"],
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD1WZXIl4sYoqznTfNEyaimf_TkCFW_ghcY6IjDQZBlFP_7aWC7lP_IEok0Dt4nWr4mwlao7fB-LbK0plznGUqieQ53CkU7u8Hg-HHHFR4d5BMjGriTzxo-KdpaEElfzEj9tf05AKF2AZ1ve1IdjfuKfK6YPoJXDLZgvt5mCW7j8ioYWedrRuaxOU1zbjzjEE1uKM4i0SfoYJxeX0EsK_IDbR8pdR18xstyWyR2iPcBSmfyH8M3XGi-Ie7zVsH6-qv0c9FNwAUdAPcY",
        "description": "Milo 是一只非常绅士的英国短毛猫，性格温顺，喜欢被人抚摸。",
        "price": "免费", "is_favorite": False, "category": "cat"
    },
    {
        "name": "Luna", "breed": "金毛寻回犬", "age": "4个月", "gender": "female", "distance": "0.8km",
        "location": "北京市 朝阳区", "tags": ["活泼好动", "服从性好"],
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAXa1J6Dvl3h5DUXxNnAZuI459Y8stjBdXsA0D65WxAgzAekPWspp65Xl2VUIq47en79UXD_po1vEz2TpOSc4wTUdYIDIFMG9kY6ES7GXxh8Ve922yfneWm6oRcsSEAp8Mfh4WMXQwSfqJHnLruEnJgts5pC5a0-lvEbtIhTSCxCso5krRuOBWS4YupSrHMG1zUinpjmNVHTXuzxEHf4t_cB57esHw143HwLR2KprdtOc-q1ww64kn06vpJWH16ykWpdu2nUEV9cXAu",
        "description": "Luna 是一只充满活力的小金毛，正在寻找一个温暖的家。",
        "price": "免费", "is_favorite": True, "category": "dog"
    }
    # Add more as needed...
]

messages = [
    {
        "type": "system", "title": "系统通知", "content": "您的领养申请已通过初审，请尽快查看！",
        "time": "10:45", "unread": True, "avatar": None
    }
]

def seed_data():
    supabase = get_supabase()
    
    print("Seeding pets...")
    supabase.table("pets").insert(pets).execute()
    
    print("Seeding messages...")
    supabase.table("messages").insert(messages).execute()
    
    print("Seed complete!")

if __name__ == "__main__":
    seed_data()
