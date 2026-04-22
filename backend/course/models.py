from pydantic import BaseModel


class ExerciseResult(BaseModel):
    lesson_id: str
    module_id: str
    chord_results: list[dict]
    total_attempts: int
    correct_count: int
    accuracy: float


class ProgressionRecommendation(BaseModel):
    can_advance: bool
    weak_chords: list[str]
    suggested_practice: list[str]
    message: str
