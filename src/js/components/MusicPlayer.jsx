import React, { useEffect, useRef, useState } from "react";

const MusicPlayer = () => {
    const audioRef = useRef(null);
    const [songs, setSongs] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const baseUrl = "https://playground.4geeks.com";

    useEffect(() => {
        const fetchSongs = async () => {
            try {
                const res = await fetch("https://playground.4geeks.com/sound/all");
                const data = await res.json();
                const completeSongs = data.songs.map(song => ({
                    ...song,
                    url: `${baseUrl}${song.url}`
                }));
                setSongs(completeSongs);
            } catch (error) {
                console.error("Error al cargar datos:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSongs();
    }, []);

    const handlePlay = (index) => {
        if (audioRef.current && songs[index]) {
            audioRef.current.src = songs[index].url;
            audioRef.current.play().catch((error) => {
                console.error("Error al intentar reproducir el audio:", error);
            });
            setCurrentIndex(index);
            setIsPlaying(true);
        }
    };

    const handleNext = () => {
        const nextIndex = (currentIndex + 1) % songs.length;
        handlePlay(nextIndex);
    };

    const handlePrevious = () => {
        const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
        handlePlay(prevIndex);
    };

    const handlePlayPause = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleVolumeUp = () => {
        if (audioRef.current) {
            audioRef.current.volume = Math.min(audioRef.current.volume + 0.1, 1);
        }
    };

    const handleVolumeDown = () => {
        if (audioRef.current) {
            audioRef.current.volume = Math.max(audioRef.current.volume - 0.1, 0);
        }
    };

    const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime);
        setDuration(audioRef.current.duration);
    };

    const handleSeek = (event) => {
        const newTime = event.target.value;
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    };

    return (
        <div className="rounded bg-dark text-light p-3 m-3 custom-player">
            <h3>SONG LIST</h3>
            {isLoading ? (
                <p>loading...</p>
            ) : (
                <ul className="list-group list-group-numbered">
                    {songs.map((song, index) => (
                        <li
                            className="border-bottom"
                            key={index}
                            onClick={() => handlePlay(index)}
                            style={{
                                fontWeight: currentIndex === index ? "bold" : "normal",
                                cursor: "pointer"
                            }}
                        >
                            {song.name}
                        </li>
                    ))}
                </ul>
            )}

            <audio ref={audioRef} onEnded={handleNext} onTimeUpdate={handleTimeUpdate} />

            <div className="mt-3">
                <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="form-range w-100 custom-range"
                    style={{
                        "--progress": duration
                            ? `${(currentTime / duration) * 100}%`
                            : "0%"
                    }}

                />
                <div className="d-flex justify-content-between">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
            <div className="text-center small mb-2">
                <h1>{songs[currentIndex]?.name || "Select song"}</h1>
            </div>

            <div className="music-controls fixed bg-dark text-white p-2 d-flex justify-content-between align-items-center">
                <div className="d-flex justify-content-center flex-grow-1">
                    <button className="btn icon-btn m-2" onClick={handlePrevious}>
                        <i className="bi bi-skip-start-fill fs-2 fs-md-4"></i>
                    </button>
                    <button className="btn icon-btn m-2" onClick={handlePlayPause}>
                        {isPlaying ? (
                            <i className="bi bi-pause-fill fs-2 fs-md-4"></i>
                        ) : (
                            <i className="bi bi-play-fill fs-2 fs-md-4"></i>
                        )}
                    </button>
                    <button className="btn icon-btn m-2" onClick={handleNext}>
                        <i className="bi bi-skip-end-fill fs-2 fs-md-4"></i>
                    </button>
                </div>

                <div className="d-flex">
                    <button className="btn icon-btn m-2" onClick={handleVolumeDown}>
                        <i className="bi bi-volume-down-fill fs-2 fs-md-4"></i>
                    </button>
                    <button className="btn icon-btn m-2" onClick={handleVolumeUp}>
                        <i className="bi bi-volume-up-fill fs-2 fs-md-4"></i>
                    </button>
                </div>
            </div>


        </div>
    );
};

export default MusicPlayer;
