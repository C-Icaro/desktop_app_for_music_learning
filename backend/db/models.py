from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey
from datetime import datetime
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, default="Guitarrista")
    created_at = Column(DateTime, default=datetime.utcnow)


class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), default=1)
    module_id = Column(String, nullable=False)
    lesson_id = Column(String, nullable=False)
    accuracy = Column(Float, default=0.0)
    completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)


class ChordStat(Base):
    __tablename__ = "chord_stats"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), default=1)
    chord_name = Column(String, nullable=False)
    attempts = Column(Integer, default=0)
    correct = Column(Integer, default=0)
    avg_response_time_ms = Column(Integer, default=0)
    updated_at = Column(DateTime, default=datetime.utcnow)


class SessionLog(Base):
    __tablename__ = "session_log"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), default=1)
    lesson_id = Column(String, nullable=False)
    chord_expected = Column(String, nullable=False)
    chord_detected = Column(String, nullable=False)
    similarity = Column(Float, default=0.0)
    response_time_ms = Column(Integer, default=0)
    timestamp = Column(DateTime, default=datetime.utcnow)
