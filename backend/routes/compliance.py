# =========================================================
# File: compliance.py
# Purpose: Compliance Document Management API endpoints for CRUD operations on compliance documents and acknowledgments.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies, initialize router, load config

import os
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from dependencies import get_db, get_current_user
from models import ComplianceDoc, ComplianceAck
from schemas import ComplianceDocOut, ComplianceAckOut
from datetime import datetime

UPLOAD_DIR = "uploads/compliance/"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Initialize router for compliance endpoints
router = APIRouter(
    prefix="/compliance",
    tags=["Compliance"],
    responses={404: {"description": "Document not found"}}
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define compliance document CRUD endpoints with proper authentication and error handling

@router.post("/upload", response_model=ComplianceDocOut)
async def upload_doc(file: UploadFile = File(...), db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """HR/Admin uploads a compliance document"""
    if user["role"] not in ["admin", "hr"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    path = os.path.join(UPLOAD_DIR, file.filename)
    with open(path, "wb") as f:
        f.write(await file.read())
    doc = ComplianceDoc(filename=file.filename, uploaded_by=user["id"], upload_date=datetime.utcnow())
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc

@router.get("/", response_model=list[ComplianceDocOut])
def list_docs(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """List all compliance documents"""
    return db.query(ComplianceDoc).all()

@router.post("/ack/{doc_id}", response_model=ComplianceAckOut)
def acknowledge_doc(doc_id: int, db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Employee acknowledges compliance document"""
    if user["role"] not in ["employee", "manager", "hr", "admin"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    ack = ComplianceAck(doc_id=doc_id, user_id=user["id"], ack_date=datetime.utcnow())
    db.add(ack)
    db.commit()
    db.refresh(ack)
    return ack

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router and cleanup

# Router is automatically available for import
# No cleanup needed for this module