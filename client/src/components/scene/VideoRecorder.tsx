import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

interface VideoRecorderProps {
  isRecording: boolean;
  onRecordingComplete?: (blob: Blob) => void;
}

let mediaRecorder: MediaRecorder | null = null;
let recordedChunks: BlobPart[] = [];

export function useVideoRecorder(isRecording: boolean, onComplete?: (blob: Blob) => void) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!isRecording) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      // Get canvas stream
      const stream = (canvas as any).captureStream(30); // 30 FPS
      streamRef.current = stream;

      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream, {
        mimeType: "video/webm;codecs=vp9",
        videoBitsPerSecond: 2500000,
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" });
        onComplete?.(blob);
      };

      mediaRecorder.start();
    } catch (error) {
      console.error("Failed to start recording:", error);
    }

    return () => {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
    };
  }, [isRecording, onComplete]);

  return { canvasRef };
}

export function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
}
