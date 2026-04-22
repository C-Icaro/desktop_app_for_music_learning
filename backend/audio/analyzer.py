import numpy as np

SAMPLE_RATE = 44100


def compute_chroma(pcm_data: np.ndarray, sr: int = SAMPLE_RATE) -> np.ndarray:
    """Compute chroma features from PCM audio data.
    
    Uses a CQT-based approach: applies FFT, maps frequency bins to
    the 12 pitch classes (C, C#, D, ..., B), and normalizes.
    """
    try:
        import librosa
        if len(pcm_data) < 512:
            return np.zeros(12)
        chroma = librosa.feature.chroma_cqt(y=pcm_data, sr=sr, n_chroma=12)
        return np.mean(chroma, axis=1)
    except ImportError:
        return _compute_chroma_fallback(pcm_data, sr)


def _compute_chroma_fallback(pcm_data: np.ndarray, sr: int) -> np.ndarray:
    """Pure numpy fallback when librosa is not available."""
    if len(pcm_data) < 512:
        return np.zeros(12)

    n = len(pcm_data)
    window = np.hanning(n)
    windowed = pcm_data * window

    fft = np.fft.rfft(windowed)
    magnitudes = np.abs(fft)
    freqs = np.fft.rfftfreq(n, 1.0 / sr)

    chroma = np.zeros(12)

    for i, freq in enumerate(freqs):
        if freq < 60 or freq > 2000:
            continue
        if freq <= 0:
            continue
        midi = 69 + 12 * np.log2(freq / 440.0)
        pitch_class = int(round(midi)) % 12
        chroma[pitch_class] += magnitudes[i]

    total = np.sum(chroma)
    if total > 0:
        chroma /= total

    return chroma
