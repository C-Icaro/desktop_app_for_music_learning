import numpy as np
from .analyzer import compute_chroma

# Chroma templates: 12 pitch classes [C, C#, D, D#, E, F, F#, G, G#, A, A#, B]
CHORD_TEMPLATES: dict[str, np.ndarray] = {
    "C":   np.array([1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0], dtype=np.float32),
    "G":   np.array([0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1], dtype=np.float32),
    "D":   np.array([0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0], dtype=np.float32),
    "Am":  np.array([1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0], dtype=np.float32),
    "Em":  np.array([0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1], dtype=np.float32),
    "F":   np.array([1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0], dtype=np.float32),
    "Dm":  np.array([0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0], dtype=np.float32),
    "A":   np.array([0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0], dtype=np.float32),
    "E":   np.array([0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1], dtype=np.float32),
}

for name in CHORD_TEMPLATES:
    t = CHORD_TEMPLATES[name]
    norm = np.linalg.norm(t)
    if norm > 0:
        CHORD_TEMPLATES[name] = t / norm

CORRECT_THRESHOLD = 0.85
PARTIAL_THRESHOLD = 0.60

NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]

# Unique pitch classes expected per chord (not per-string, but pitch classes)
CHORD_NOTES: dict[str, set[str]] = {
    "Em": {"E", "G", "B"},
    "Am": {"A", "C", "E"},
    "C":  {"C", "E", "G"},
    "G":  {"G", "B", "D"},
    "D":  {"D", "F#", "A"},
    "F":  {"F", "A", "C"},
    "Dm": {"D", "F", "A"},
    "A":  {"A", "C#", "E"},
    "E":  {"E", "G#", "B"},
}

DETECTION_THRESHOLD = 0.15


def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    norm_a = np.linalg.norm(a)
    norm_b = np.linalg.norm(b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return float(np.dot(a, b) / (norm_a * norm_b))


def diagnose(chroma: np.ndarray, expected_chord: str) -> dict:
    """Compare detected chroma bins against expected chord notes."""
    expected_notes = CHORD_NOTES.get(expected_chord, set())
    if not expected_notes:
        return {
            "detected_notes": [],
            "expected_notes": [],
            "missing_notes": [],
            "extra_notes": [],
            "likely_issue": "none",
        }

    max_val = float(np.max(chroma)) if np.max(chroma) > 0 else 1.0
    normalized = chroma / max_val if max_val > 0 else chroma

    detected: set[str] = set()
    for i, val in enumerate(normalized):
        if val >= DETECTION_THRESHOLD:
            detected.add(NOTE_NAMES[i])

    expected_list = sorted(expected_notes)
    detected_list = sorted(detected)
    missing = sorted(expected_notes - detected)
    extra = sorted(detected - expected_notes)

    if not missing and not extra:
        likely_issue = "none"
    elif missing and not extra:
        if float(np.max(chroma)) < 0.05:
            likely_issue = "weak_signal"
        else:
            likely_issue = "muted_string"
    elif extra and not missing:
        likely_issue = "extra_noise"
    elif missing and extra:
        likely_issue = "wrong_fret"
    else:
        likely_issue = "none"

    return {
        "detected_notes": detected_list,
        "expected_notes": expected_list,
        "missing_notes": missing,
        "extra_notes": extra,
        "likely_issue": likely_issue,
    }


class ChordDetector:
    def __init__(self):
        self.templates = CHORD_TEMPLATES

    def detect(self, pcm_data: np.ndarray, expected_chord: str | None = None) -> dict:
        chroma = compute_chroma(pcm_data)

        best_chord = ""
        best_similarity = 0.0
        similarities: dict[str, float] = {}

        for chord_name, template in self.templates.items():
            sim = cosine_similarity(chroma, template)
            similarities[chord_name] = sim
            if sim > best_similarity:
                best_similarity = sim
                best_chord = chord_name

        if expected_chord and expected_chord in similarities:
            expected_similarity = similarities[expected_chord]
        else:
            expected_similarity = best_similarity

        if expected_similarity >= CORRECT_THRESHOLD:
            status = "correct"
        elif expected_similarity >= PARTIAL_THRESHOLD:
            status = "partial"
        else:
            status = "incorrect"

        diagnosis = None
        if expected_chord and status != "correct":
            diagnosis = diagnose(chroma, expected_chord)

        return {
            "chord_detected": best_chord,
            "similarity": expected_similarity,
            "status": status,
            "all_similarities": similarities,
            "diagnosis": diagnosis,
        }
