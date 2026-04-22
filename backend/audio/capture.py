import numpy as np

SAMPLE_RATE = 44100
FRAME_SIZE = 4096


def pcm_from_list(samples: list[float]) -> np.ndarray:
    return np.array(samples, dtype=np.float32)


def is_silent(pcm_data: np.ndarray, threshold: float = 0.01) -> bool:
    return float(np.max(np.abs(pcm_data))) < threshold
