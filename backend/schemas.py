from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any

class LoginRequest(BaseModel):
    email: str
    password: str
    portalRole: Optional[str] = None

class UserSchema(BaseModel):
    id: str
    email: str
    name: str
    role: str
    employeeId: Optional[str] = None
    departmentId: Optional[str] = None
    departmentName: Optional[str] = None
    designation: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    joiningDate: Optional[str] = None
    status: str

class LoginResponse(BaseModel):
    success: bool
    token: str
    refreshToken: Optional[str] = "refresh_token_strivenest_mock_2026"
    user: UserSchema
    redirectPath: str

class CommonResponse(BaseModel):
    success: bool
    message: Optional[str] = None
