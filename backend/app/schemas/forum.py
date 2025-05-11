from pydantic import BaseModel
from typing import Optional, List
import datetime
from .user import User # Import User schema for author details

# --- Post Schemas ---
class ForumPostBase(BaseModel):
    title: str
    content: str

class ForumPostCreate(ForumPostBase):
    pass

class ForumPostUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    is_locked: Optional[bool] = None

# --- Comment Schemas ---
class ForumCommentBase(BaseModel):
    content: str

class ForumCommentCreate(ForumCommentBase):
    post_id: int # Need post ID when creating

class ForumCommentUpdate(BaseModel):
    content: Optional[str] = None

# --- Schemas returned by API (including relationships) ---
class ForumComment(ForumCommentBase):
    id: int
    post_id: int
    author_id: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    author: User # Nested author details

    class Config:
        from_attributes = True

class ForumPost(ForumPostBase):
    id: int
    author_id: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    is_locked: bool
    author: User # Nested author details
    comments: List[ForumComment] = [] # Include comments

    class Config:
        from_attributes = True
