import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedScene from "@/components/scene/AnimatedScene";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Volume2, Upload, Download, Video } from "lucide-react";

export default function VideoCreator() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [audioFile, setAudioFile] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<BlobPart[]>([]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setAudioTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", () => setIsPlaying(false));

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", () => setIsPlaying(false));
    };
  }, []);

  const startRecording = async () => {
    if (!canvasRef.current) return;

    try {
      const stream = (canvasRef.current as any).captureStream(30);
      
      // Add audio to the stream
      if (audioRef.current && audioRef.current.currentTime === 0) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = audioContext.createMediaElementSource(audioRef.current);
        const destination = audioContext.createMediaStreamDestination();
        source.connect(destination);
        
        const audioTracks = destination.stream.getAudioTracks();
        audioTracks.forEach((track: MediaStreamAudioTrack) => stream.addTrack(track));
      }

      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream, {
        mimeType: "video/webm;codecs=vp9",
        videoBitsPerSecond: 2500000,
      });

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        downloadVideo(blob);
      };

      setMediaRecorder(recorder);
      setRecordedChunks(chunks);
      recorder.start();
      setIsRecording(true);

      // Start audio playback
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Failed to start recording:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsRecording(false);
    setIsPlaying(false);
  };

  const downloadVideo = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `3d-visualizer-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const reset = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.pause();
      setIsPlaying(false);
      setAudioTime(0);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioFile(url);
      if (audioRef.current) {
        audioRef.current.src = url;
      }
    }
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative w-full min-h-screen bg-background text-foreground overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0 w-full h-full" ref={canvasRef as any}>
        <AnimatedScene audioTime={audioTime} isPlaying={isPlaying} />
      </div>

      {/* Controls Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-background via-background/80 to-transparent p-8"
      >
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Audio Upload */}
          {!audioFile && (
            <label className="flex items-center justify-center w-full px-6 py-4 border-2 border-dashed border-primary/30 rounded-lg cursor-pointer hover:border-primary/60 transition-colors bg-white/5">
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">Upload Audio File</span>
              </div>
              <input
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="hidden"
              />
            </label>
          )}

          {audioFile && (
            <>
              {/* Progress Bar */}
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={audioTime}
                  onChange={(e) => {
                    const time = parseFloat(e.target.value);
                    if (audioRef.current) {
                      audioRef.current.currentTime = time;
                    }
                    setAudioTime(time);
                  }}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatTime(audioTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {!isRecording ? (
                    <>
                      <Button
                        size="lg"
                        onClick={togglePlayPause}
                        className="bg-primary text-background hover:bg-primary/90 h-12 w-12 p-0"
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5 ml-0.5" />
                        )}
                      </Button>

                      <Button
                        size="lg"
                        variant="outline"
                        onClick={reset}
                        className="border-white/20 hover:bg-white/5 h-12 px-4"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>

                      <Button
                        size="lg"
                        className="bg-secondary text-background hover:bg-secondary/90 h-12 px-6 ml-4"
                        onClick={startRecording}
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Record Video
                      </Button>
                    </>
                  ) : (
                    <>
                      <span className="text-sm text-secondary font-medium flex items-center gap-2">
                        <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                        Recording...
                      </span>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-secondary text-secondary hover:bg-secondary/10 h-12 px-6 ml-4"
                        onClick={stopRecording}
                      >
                        Stop & Export
                      </Button>
                    </>
                  )}

                  <div className="flex items-center gap-3 ml-4">
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => {
                        const vol = parseFloat(e.target.value);
                        setVolume(vol);
                        if (audioRef.current) {
                          audioRef.current.volume = vol;
                        }
                      }}
                      className="w-24 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>

                {!isRecording && (
                  <label className="cursor-pointer">
                    <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Change Audio
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-8 left-8 z-10"
      >
        <h1 className="text-3xl font-display font-bold">3D Video Creator</h1>
        <p className="text-muted-foreground">Upload audio, record your 3D animation, and export as video</p>
      </motion.div>
    </div>
  );
}
