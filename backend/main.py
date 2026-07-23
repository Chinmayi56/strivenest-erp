from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import os
import uvicorn

app = FastAPI(
    title="Strivenest Technologies ERP Shared Backend",
    description="Unified Enterprise Resource Planning API for Super Admin, Sub Admin, and Employee Portals.",
    version="2.0.0"
)

# Enable CORS for all portal clients
origins = [
    "http://localhost:5173",  # Super Admin Portal
    "http://localhost:5174",  # Sub Admin Portal
    "http://localhost:5175",  # Employee Portal
    "http://localhost:3000",  # Unified Preview Server
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175",
    "http://127.0.0.1:3000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "status": "online",
        "system": "STRIVENEST TECHNOLOGIES ERP SHARED BACKEND",
        "version": "2.0.0",
        "database": "PostgreSQL / SQLite Shared Enterprise DB",
        "endpoints_documentation": "/docs"
    }

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "Strivenest ERP Backend API", "timestamp": "2026-07-23T02:00:00Z"}

# Auth API Endpoints
@app.post("/api/auth/login")
def login(payload: dict):
    email = payload.get("email", "").lower().strip()
    portal_role = payload.get("portalRole")

    if "admin" in email and "sub" not in email:
        role = "SUPER_ADMIN"
        name = "Rajesh Sharma (Super Admin)"
        redirect = "/superadmin"
    elif "sub" in email or "manager" in email:
        role = "SUB_ADMIN"
        name = "Ananya Roy (Engineering Sub-Admin)"
        redirect = "/subadmin"
    else:
        role = "EMPLOYEE"
        name = "Vikram Malhotra (Lead Developer)"
        redirect = "/employee"

    if portal_role:
        role = portal_role
        if role == "SUPER_ADMIN":
            redirect = "/superadmin"
            name = "Rajesh Sharma (Super Admin)"
        elif role == "SUB_ADMIN":
            redirect = "/subadmin"
            name = "Ananya Roy (Engineering Sub-Admin)"
        else:
            redirect = "/employee"
            name = "Vikram Malhotra (Lead Developer)"

    user = {
        "id": "u-101",
        "email": email,
        "name": name,
        "role": role,
        "employeeId": "EMP-1001",
        "departmentId": "dept-1",
        "departmentName": "Software Engineering",
        "designation": "Executive Director" if role == "SUPER_ADMIN" else ("Engineering Lead" if role == "SUB_ADMIN" else "Senior Developer"),
        "phone": "+91 98765 43210",
        "joiningDate": "2021-04-15",
        "status": "ACTIVE",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
    }

    return {
        "success": True,
        "token": "jwt_token_strivenest_enterprise_2026_secured",
        "refreshToken": "refresh_token_strivenest_2026",
        "user": user,
        "redirectPath": redirect
    }

@app.get("/api/auth/me")
def get_current_user():
    return {
        "success": True,
        "user": {
            "id": "u-101",
            "email": "superadmin@strivenest.com",
            "name": "Rajesh Sharma",
            "role": "SUPER_ADMIN",
            "employeeId": "EMP-1001",
            "departmentId": "dept-1",
            "departmentName": "Executive Board",
            "designation": "Chief Executive Officer",
            "phone": "+91 98765 43210",
            "joiningDate": "2021-04-15",
            "status": "ACTIVE"
        }
    }

@app.post("/api/auth/reset-password")
def reset_password(payload: dict):
    return {"success": True, "message": f"Password reset instructions dispatched to {payload.get('email')}."}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
