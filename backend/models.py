from sqlalchemy import Column, String, Integer, Float, Boolean, Text, DateTime, JSON, ForeignKey
from sqlalchemy.orm import relationship
import datetime
from .database import Base

class UserModel(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String, nullable=False)
    role = Column(String, nullable=False) # SUPER_ADMIN, SUB_ADMIN, EMPLOYEE
    employee_id = Column(String, nullable=True)
    department_id = Column(String, nullable=True)
    department_name = Column(String, nullable=True)
    designation = Column(String, nullable=True)
    avatar = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    joining_date = Column(String, nullable=True)
    status = Column(String, default="ACTIVE")

class EmployeeModel(Base):
    __tablename__ = "employees"

    id = Column(String, primary_key=True, index=True)
    employee_id = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    role = Column(String, default="EMPLOYEE")
    department_id = Column(String, nullable=False)
    department_name = Column(String, nullable=False)
    designation = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    joining_date = Column(String, nullable=False)
    status = Column(String, default="ACTIVE")
    salary = Column(Float, default=0.0)
    bank_account = Column(String, nullable=True)
    pan_number = Column(String, nullable=True)
    performance_score = Column(Float, default=85.0)
    avatar = Column(String, nullable=True)

class SubAdminModel(Base):
    __tablename__ = "subadmins"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    department_id = Column(String, nullable=False)
    department_name = Column(String, nullable=False)
    assigned_permissions = Column(JSON, default=list)
    status = Column(String, default="ACTIVE")
    managed_employees_count = Column(Integer, default=0)
    phone = Column(String, nullable=False)
    joining_date = Column(String, nullable=False)
    avatar = Column(String, nullable=True)

class DepartmentModel(Base):
    __tablename__ = "departments"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String, nullable=False)
    department_head = Column(String, nullable=False)
    head_email = Column(String, nullable=False)
    employee_count = Column(Integer, default=0)
    active_projects_count = Column(Integer, default=0)
    budget = Column(Float, default=0.0)
    status = Column(String, default="ACTIVE")
    description = Column(Text, nullable=True)

class ClientModel(Base):
    __tablename__ = "clients"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    company = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    gstin = Column(String, nullable=False)
    address = Column(Text, nullable=False)
    total_billed = Column(Float, default=0.0)
    pending_payment = Column(Float, default=0.0)
    active_projects_count = Column(Integer, default=0)
    status = Column(String, default="ACTIVE")
    avatar = Column(String, nullable=True)

class ProjectModel(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, index=True)
    code = Column(String, nullable=False)
    name = Column(String, nullable=False)
    client_id = Column(String, nullable=False)
    client_name = Column(String, nullable=False)
    department_id = Column(String, nullable=False)
    department_name = Column(String, nullable=False)
    start_date = Column(String, nullable=False)
    end_date = Column(String, nullable=False)
    budget = Column(Float, default=0.0)
    spent = Column(Float, default=0.0)
    progress = Column(Float, default=0.0)
    status = Column(String, default="IN_PROGRESS")
    team_lead = Column(String, nullable=False)
    team_members_count = Column(Integer, default=1)
    milestones = Column(JSON, default=list)
    description = Column(Text, nullable=True)

class TaskModel(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, index=True)
    code = Column(String, nullable=False)
    title = Column(String, nullable=False)
    project_id = Column(String, nullable=False)
    project_name = Column(String, nullable=False)
    assignee_id = Column(String, nullable=False)
    assignee_name = Column(String, nullable=False)
    assignee_avatar = Column(String, nullable=True)
    priority = Column(String, default="MEDIUM")
    status = Column(String, default="TODO")
    due_date = Column(String, nullable=False)
    estimated_hours = Column(Float, default=8.0)
    logged_hours = Column(Float, default=0.0)
    description = Column(Text, nullable=True)

class AttendanceModel(Base):
    __tablename__ = "attendance"

    id = Column(String, primary_key=True, index=True)
    employee_id = Column(String, nullable=False)
    employee_name = Column(String, nullable=False)
    date = Column(String, nullable=False)
    check_in = Column(String, nullable=False)
    check_out = Column(String, nullable=True)
    hours_worked = Column(Float, nullable=True)
    status = Column(String, default="PRESENT")
    late_by_minutes = Column(Integer, default=0)
    early_logout_minutes = Column(Integer, default=0)
    location = Column(String, nullable=True)
    ip_address = Column(String, nullable=True)

class LeaveModel(Base):
    __tablename__ = "leaves"

    id = Column(String, primary_key=True, index=True)
    employee_id = Column(String, nullable=False)
    employee_name = Column(String, nullable=False)
    leave_type = Column(String, nullable=False)
    start_date = Column(String, nullable=False)
    end_date = Column(String, nullable=False)
    days = Column(Integer, default=1)
    reason = Column(Text, nullable=False)
    status = Column(String, default="PENDING")
    applied_on = Column(String, nullable=False)
    approved_by = Column(String, nullable=True)
    rejection_reason = Column(String, nullable=True)

class InvoiceModel(Base):
    __tablename__ = "invoices"

    id = Column(String, primary_key=True, index=True)
    invoice_number = Column(String, unique=True, nullable=False)
    client_id = Column(String, nullable=False)
    client_name = Column(String, nullable=False)
    client_gstin = Column(String, nullable=False)
    client_address = Column(Text, nullable=False)
    issue_date = Column(String, nullable=False)
    due_date = Column(String, nullable=False)
    items = Column(JSON, default=list)
    subtotal = Column(Float, default=0.0)
    gst_rate = Column(Float, default=18.0)
    cgst_amount = Column(Float, default=0.0)
    sgst_amount = Column(Float, default=0.0)
    igst_amount = Column(Float, default=0.0)
    total_gst = Column(Float, default=0.0)
    total_amount = Column(Float, default=0.0)
    status = Column(String, default="SENT")

class SettingsModel(Base):
    __tablename__ = "tenant_settings"

    id = Column(String, primary_key=True, default="default")
    company_name = Column(String, default="Strivenest Technologies Pvt. Ltd.")
    company_address = Column(String, default="Innovation Hub, Sector 62, Noida, UP")
    company_phone = Column(String, default="+91 98765 43210")
    company_email = Column(String, default="contact@strivenest.com")
    company_gstin = Column(String, default="09AAACS1234A1Z5")
    currency_symbol = Column(String, default="₹")
    theme_preset = Column(String, default="SLATE_MODERN")
    mode = Column(String, default="light")
    session_timeout_minutes = Column(Integer, default=60)
    enable_auto_gst = Column(Boolean, default=True)
    enable_geo_attendance = Column(Boolean, default=True)
    mfa_required = Column(Boolean, default=False)
