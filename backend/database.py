import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://strivenest_user:strivenest_pass@localhost:5432/strivenest_db")

# Fall back to SQLite in-memory or local file if PostgreSQL driver or URL isn't reachable locally in sandbox
if "postgresql" in DATABASE_URL:
    try:
        engine = create_engine(DATABASE_URL, pool_pre_ping=True)
    except Exception:
        engine = create_engine("sqlite:///./strivenest.db", connect_args={"check_same_thread": False})
else:
    engine = create_engine("sqlite:///./strivenest.db", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
