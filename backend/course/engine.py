from .models import ExerciseResult, ProgressionRecommendation

MIN_ACCURACY = 0.70
MIN_ACCURACY_SONGS = 0.60
REVIEW_THRESHOLD = 0.65
WEAK_CHORD_THRESHOLD = 0.50


class ProgressionEngine:
    def evaluate(self, result: ExerciseResult, is_song: bool = False) -> ProgressionRecommendation:
        threshold = MIN_ACCURACY_SONGS if is_song else MIN_ACCURACY
        can_advance = result.accuracy >= threshold

        chord_accuracy: dict[str, list[bool]] = {}
        for cr in result.chord_results:
            chord = cr.get("chord", "")
            correct = cr.get("status") == "correct"
            chord_accuracy.setdefault(chord, []).append(correct)

        weak_chords = []
        for chord, results in chord_accuracy.items():
            acc = sum(results) / len(results) if results else 0
            if acc < WEAK_CHORD_THRESHOLD:
                weak_chords.append(chord)

        suggested_practice = []
        if weak_chords:
            suggested_practice = [f"Pratique o acorde {c} isoladamente" for c in weak_chords]

        if can_advance:
            if weak_chords:
                message = (
                    f"Aprovado! Mas revise: {', '.join(weak_chords)}. "
                    f"Taxa geral: {result.accuracy:.0%}"
                )
            else:
                message = f"Excelente! Taxa de acerto: {result.accuracy:.0%}. Avance para a próxima lição."
        else:
            message = (
                f"Quase lá! Taxa de acerto: {result.accuracy:.0%}. "
                f"Você precisa de {threshold:.0%} para avançar."
            )
            if weak_chords:
                message += f" Foque nos acordes: {', '.join(weak_chords)}."

        return ProgressionRecommendation(
            can_advance=can_advance,
            weak_chords=weak_chords,
            suggested_practice=suggested_practice,
            message=message,
        )

    def should_insert_review(self, lessons_completed: int) -> bool:
        return lessons_completed > 0 and lessons_completed % 5 == 0

    def calculate_bpm(self, accuracy: float, base_bpm: int = 60, max_bpm: int = 120) -> int:
        if accuracy >= 0.9:
            return min(base_bpm + 30, max_bpm)
        elif accuracy >= 0.8:
            return min(base_bpm + 20, max_bpm)
        elif accuracy >= 0.7:
            return min(base_bpm + 10, max_bpm)
        return base_bpm
