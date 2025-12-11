import { useEffect, useState } from "react";
import { Mic, Square, RotateCcw, Check } from "lucide-react";
import { useAudioRecorder } from "../hooks/useAudioRecorder";
import { Button } from "./ui/Button";

interface AudioRecorderProps {
    onRecordingComplete: (blob: Blob) => void;
}

export function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
    const { isRecording, audioBlob, startRecording, stopRecording, resetRecording } = useAudioRecorder();
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        let interval: number;
        if (isRecording) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        } else {
            setTimer(0);
        }
        return () => clearInterval(interval);
    }, [isRecording]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleConfirm = () => {
        if (audioBlob) {
            onRecordingComplete(audioBlob);
        }
    };

    if (audioBlob) {
        return (
            <div className="flex flex-col items-center space-y-4 p-6 border-2 border-primary-light/50 rounded-xl bg-primary-light/5">
                <div className="text-lg font-medium text-gray-700">Recording Finished</div>
                <audio src={URL.createObjectURL(audioBlob)} controls className="w-full max-w-md" />
                <div className="flex space-x-3">
                    <Button variant="secondary" onClick={resetRecording}>
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Redo
                    </Button>
                    <Button onClick={handleConfirm}>
                        <Check className="w-4 h-4 mr-2" />
                        Use Recording
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-primary-light transition-colors">
            <div className={`p-4 rounded-full ${isRecording ? 'bg-red-100 animate-pulse' : 'bg-gray-100'}`}>
                <Mic className={`w-8 h-8 ${isRecording ? 'text-red-500' : 'text-gray-500'}`} />
            </div>

            {isRecording && (
                <div className="text-2xl font-mono font-bold text-gray-800">
                    {formatTime(timer)}
                </div>
            )}

            <div className="flex space-x-4">
                {!isRecording ? (
                    <Button onClick={startRecording} size="lg">
                        Start Recording
                    </Button>
                ) : (
                    <Button onClick={stopRecording} variant="danger" size="lg">
                        <Square className="w-4 h-4 mr-2 fill-current" />
                        Stop
                    </Button>
                )}
            </div>
        </div>
    );
}
