from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.database.session import get_db
from app.utils import crud_forum, dependencies

router = APIRouter()

# --- Forum Posts ---

@router.post("/posts/", response_model=schemas.ForumPost, status_code=status.HTTP_201_CREATED)
def create_new_post(
    post: schemas.ForumPostCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Create a new forum post. Requires authentication.
    """
    return crud_forum.create_post(db=db, post=post, author_id=current_user.id)


@router.get("/posts/", response_model=List[schemas.ForumPost])
def read_all_posts(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """
    Retrieve a list of forum posts. Public access.
    """
    posts = crud_forum.get_posts(db, skip=skip, limit=limit)
    return posts


@router.get("/posts/{post_id}", response_model=schemas.ForumPost)
def read_single_post(
    post_id: int,
    db: Session = Depends(get_db),
):
    """
    Retrieve a single forum post by ID. Public access.
    """
    db_post = crud_forum.get_post(db, post_id=post_id)
    if db_post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return db_post


@router.put("/posts/{post_id}", response_model=schemas.ForumPost)
def update_existing_post(
    post_id: int,
    post_update: schemas.ForumPostUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Update a forum post. Requires authentication and user must be the author.
    """
    updated_post = crud_forum.update_post(db, post_id=post_id, post_update=post_update, author_id=current_user.id)
    if updated_post is None:
        # Could be not found or not authorized
        db_post = crud_forum.get_post(db, post_id=post_id) # Check if it exists
        if db_post is None:
             raise HTTPException(status_code=404, detail="Post not found")
        else:
             raise HTTPException(status_code=403, detail="Not authorized to update this post")
    return updated_post


@router.delete("/posts/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Delete a forum post. Requires authentication and user must be the author.
    """
    deleted_post = crud_forum.delete_post(db, post_id=post_id, author_id=current_user.id)
    if deleted_post is None:
        db_post = crud_forum.get_post(db, post_id=post_id) # Check if it exists
        if db_post is None:
             raise HTTPException(status_code=404, detail="Post not found")
        else:
             raise HTTPException(status_code=403, detail="Not authorized to delete this post")
    return None


# --- Forum Comments ---

@router.post("/posts/{post_id}/comments/", response_model=schemas.ForumComment, status_code=status.HTTP_201_CREATED)
def create_new_comment(
    post_id: int,
    comment: schemas.ForumCommentCreate, # Requires post_id in body too
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Create a comment on a specific post. Requires authentication.
    """
    if comment.post_id != post_id:
        raise HTTPException(status_code=400, detail="Post ID in path does not match Post ID in request body")

    created_comment = crud_forum.create_comment(db=db, comment=comment, author_id=current_user.id)
    if created_comment is None:
         # This happens if the post_id doesn't exist
         raise HTTPException(status_code=404, detail="Post not found")
    return created_comment


@router.get("/posts/{post_id}/comments/", response_model=List[schemas.ForumComment])
def read_comments_for_post(
    post_id: int,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """
    Retrieve comments for a specific post. Public access.
    """
    # First check if post exists to return 404 if needed
    db_post = crud_forum.get_post(db, post_id=post_id)
    if db_post is None:
        raise HTTPException(status_code=404, detail="Post not found")

    comments = crud_forum.get_comments_by_post(db, post_id=post_id, skip=skip, limit=limit)
    return comments


@router.put("/comments/{comment_id}", response_model=schemas.ForumComment)
def update_existing_comment(
    comment_id: int,
    comment_update: schemas.ForumCommentUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Update a comment. Requires authentication and user must be the author.
    """
    updated_comment = crud_forum.update_comment(db, comment_id=comment_id, comment_update=comment_update, author_id=current_user.id)
    if updated_comment is None:
        db_comment = crud_forum.get_comment(db, comment_id=comment_id) # Check if it exists
        if db_comment is None:
             raise HTTPException(status_code=404, detail="Comment not found")
        else:
             raise HTTPException(status_code=403, detail="Not authorized to update this comment")
    return updated_comment


@router.delete("/comments/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_comment(
    comment_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(dependencies.get_current_active_user),
):
    """
    Delete a comment. Requires authentication and user must be the author.
    """
    deleted_comment = crud_forum.delete_comment(db, comment_id=comment_id, author_id=current_user.id)
    if deleted_comment is None:
        db_comment = crud_forum.get_comment(db, comment_id=comment_id) # Check if it exists
        if db_comment is None:
             raise HTTPException(status_code=404, detail="Comment not found")
        else:
             raise HTTPException(status_code=403, detail="Not authorized to delete this comment")
    return None
