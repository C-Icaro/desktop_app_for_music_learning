from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import json
import numpy as np

from audio.chord_detector import ChordDetector
from db.database import engine, SessionLocal
from db import models as db_models
from course.engine import ProgressionEngine

db_models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Guitarra Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

detector = ChordDetector()
progression = ProgressionEngine()


@app.get("/health")
def health():
    return {"status": "ok"}


@app.websocket("/ws/audio")
async def audio_websocket(websocket: WebSocket):
    await websocket.accept()
    expected_chord: str | None = None

    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            if message.get("type") == "set_chord":
                expected_chord = message["chord"]
                await websocket.send_json({"type": "chord_set", "chord": expected_chord})
                continue

            if message.get("type") == "audio_data":
                pcm_data = np.array(message["samples"], dtype=np.float32)
                result = detector.detect(pcm_data, expected_chord)
                response = {
                    "type": "feedback",
                    "chord_detected": result["chord_detected"],
                    "expected": expected_chord or "",
                    "similarity": round(result["similarity"], 3),
                    "status": result["status"],
                }
                if result.get("diagnosis"):
                    response["diagnosis"] = result["diagnosis"]
                await websocket.send_json(response)

    except WebSocketDisconnect:
        pass


@app.get("/api/progress")
def get_progress(user_id: int = 1):
    db = SessionLocal()
    try:
        lessons = db.query(db_models.Progress).filter(
            db_models.Progress.user_id == user_id
        ).all()

        chord_stats = db.query(db_models.ChordStat).filter(
            db_models.ChordStat.user_id == user_id
        ).all()

        return {
            "lessons": [
                {
                    "lessonId": p.lesson_id,
                    "moduleId": p.module_id,
                    "accuracy": p.accuracy,
                    "completed": p.completed,
                    "completedAt": p.completed_at.isoformat() if p.completed_at else None,
                }
                for p in lessons
            ],
            "chord_stats": [
                {
                    "chordName": cs.chord_name,
                    "attempts": cs.attempts,
                    "correct": cs.correct,
                    "accuracy": cs.correct / cs.attempts if cs.attempts > 0 else 0,
                    "avgResponseTimeMs": cs.avg_response_time_ms,
                }
                for cs in chord_stats
            ],
        }
    finally:
        db.close()


@app.post("/api/progress")
def save_progress(data: dict, user_id: int = 1):
    db = SessionLocal()
    try:
        from datetime import datetime

        existing = db.query(db_models.Progress).filter(
            db_models.Progress.user_id == user_id,
            db_models.Progress.lesson_id == data["lesson_id"],
        ).first()

        if existing:
            existing.accuracy = max(existing.accuracy, data["accuracy"])
            if data.get("completed") and not existing.completed:
                existing.completed = True
                existing.completed_at = datetime.utcnow()
        else:
            progress = db_models.Progress(
                user_id=user_id,
                module_id=data["module_id"],
                lesson_id=data["lesson_id"],
                accuracy=data["accuracy"],
                completed=data.get("completed", False),
                completed_at=datetime.utcnow() if data.get("completed") else None,
            )
            db.add(progress)

        db.commit()
        return {"status": "saved"}
    finally:
        db.close()


@app.post("/api/progress/chord")
def save_chord_stat(data: dict, user_id: int = 1):
    db = SessionLocal()
    try:
        existing = db.query(db_models.ChordStat).filter(
            db_models.ChordStat.user_id == user_id,
            db_models.ChordStat.chord_name == data["chord_name"],
        ).first()

        if existing:
            existing.attempts += data.get("attempts", 1)
            existing.correct += data.get("correct", 0)
            if data.get("avg_response_time_ms"):
                existing.avg_response_time_ms = int(
                    (existing.avg_response_time_ms + data["avg_response_time_ms"]) / 2
                )
        else:
            from datetime import datetime
            stat = db_models.ChordStat(
                user_id=user_id,
                chord_name=data["chord_name"],
                attempts=data.get("attempts", 1),
                correct=data.get("correct", 0),
                avg_response_time_ms=data.get("avg_response_time_ms", 0),
                updated_at=datetime.utcnow(),
            )
            db.add(stat)

        db.commit()
        return {"status": "saved"}
    finally:
        db.close()


@app.get("/api/progress/weaknesses")
def get_weaknesses(user_id: int = 1):
    db = SessionLocal()
    try:
        stats = db.query(db_models.ChordStat).filter(
            db_models.ChordStat.user_id == user_id,
            db_models.ChordStat.attempts >= 3,
        ).all()

        weak = []
        for cs in stats:
            accuracy = cs.correct / cs.attempts if cs.attempts > 0 else 0
            if accuracy < 0.5:
                weak.append({
                    "chordName": cs.chord_name,
                    "accuracy": round(accuracy, 3),
                    "attempts": cs.attempts,
                })

        weak.sort(key=lambda x: x["accuracy"])
        return {"weaknesses": weak}
    finally:
        db.close()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8765)
