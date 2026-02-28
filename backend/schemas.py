from pydantic import BaseModel, HttpUrl
from typing import List, Optional
from datetime import datetime

class PetBase(BaseModel):
    name: str
    breed: str
    age: str
    gender: str
    distance: Optional[str] = None
    location: Optional[str] = None
    tags: List[str] = []
    image: Optional[str] = None
    description: Optional[str] = None
    price: str = "免费"
    is_favorite: bool = False
    category: str
    weight: Optional[str] = None
    vaccine: Optional[str] = None
    neutered: Optional[str] = None

class PetCreate(PetBase):
    pass

class Pet(PetBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

class MessageBase(BaseModel):
    type: str
    title: str
    content: str
    time: str
    unread: bool = True
    unread_count: int = 0
    avatar: Optional[str] = None

class MessageCreate(MessageBase):
    pass

class Message(MessageBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

class UserProfileBase(BaseModel):
    name: str
    avatar: Optional[str] = None
    favorites_count: int = 0
    published_count: int = 0
    pending_count: int = 0

class UserProfile(UserProfileBase):
    id: str

    class Config:
        from_attributes = True
