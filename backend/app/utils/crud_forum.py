from sqlalchemy.orm import Session
from sqlalchemy import desc # Import desc for ordering
from app import models, schemas

# --- Forum Posts --- 
def get_post(db: Session, post_id: int):
    return db.query(models.ForumPost).filter(models.ForumPost.id == post_id).first()

def get_posts(db: Session, skip: int = 0, limit: int = 100):
    # Order by creation date, newest first
    return db.query(models.ForumPost).order_by(desc(models.ForumPost.created_at)).offset(skip).limit(limit).all()

def create_post(db: Session, post: schemas.ForumPostCreate, author_id: int):
    db_post = models.ForumPost(**post.model_dump(), author_id=author_id)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

def update_post(db: Session, post_id: int, post_update: schemas.ForumPostUpdate, author_id: int):
    db_post = db.query(models.ForumPost).filter(models.ForumPost.id == post_id).first()
    # Check if post exists and if the user is the author (or potentially an admin later)
    if db_post and db_post.author_id == author_id:
        update_data = post_update.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_post, key, value)
        db.commit()
        db.refresh(db_post)
    # If you want to return None or raise Exception when update is not allowed:
    # elif db_post and db_post.author_id != author_id:
    #     raise HTTPException(status_code=403, detail="Not authorized to update this post")
    # else: # post not found
    #     raise HTTPException(status_code=404, detail="Post not found")
    return db_post # Returns None if post not found or author mismatch

def delete_post(db: Session, post_id: int, author_id: int):
    db_post = db.query(models.ForumPost).filter(models.ForumPost.id == post_id).first()
    # Check if post exists and user is the author
    if db_post and db_post.author_id == author_id:
        db.delete(db_post)
        db.commit()
        return db_post # Indicate success
    return None # Indicate failure (not found or not authorized)

# --- Forum Comments --- 
def get_comment(db: Session, comment_id: int):
    return db.query(models.ForumComment).filter(models.ForumComment.id == comment_id).first()

def get_comments_by_post(db: Session, post_id: int, skip: int = 0, limit: int = 100):
    # Order by creation date, oldest first for conversation flow
    return db.query(models.ForumComment).filter(models.ForumComment.post_id == post_id).order_by(models.ForumComment.created_at.asc()).offset(skip).limit(limit).all()

def create_comment(db: Session, comment: schemas.ForumCommentCreate, author_id: int):
    # Check if the post exists before allowing comment creation
    db_post = get_post(db, comment.post_id)
    if not db_post:
        return None # Or raise HTTPException(status_code=404, detail="Post not found")
    
    db_comment = models.ForumComment(
        content=comment.content,
        post_id=comment.post_id,
        author_id=author_id
    )
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    return db_comment

def update_comment(db: Session, comment_id: int, comment_update: schemas.ForumCommentUpdate, author_id: int):
    db_comment = db.query(models.ForumComment).filter(models.ForumComment.id == comment_id).first()
    # Check if comment exists and user is the author
    if db_comment and db_comment.author_id == author_id:
        update_data = comment_update.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_comment, key, value)
        db.commit()
        db.refresh(db_comment)
    return db_comment # Returns None if not found or author mismatch

def delete_comment(db: Session, comment_id: int, author_id: int):
    db_comment = db.query(models.ForumComment).filter(models.ForumComment.id == comment_id).first()
    # Check if comment exists and user is the author
    if db_comment and db_comment.author_id == author_id:
        db.delete(db_comment)
        db.commit()
        return db_comment # Indicate success
    return None # Indicate failure
