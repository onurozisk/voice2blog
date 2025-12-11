import { type ChangeEvent, useState } from "react";
import { Upload } from "lucide-react";

interface FileUploadProps {
    onFileSelect: (file: File) => void;
}

export function FileUpload({ onFileSelect }: FileUploadProps) {
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndPass(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndPass(e.target.files[0]);
        }
    };

    const validateAndPass = (file: File) => {
        // Basic validation: Check if it is an audio file
        if (!file.type.startsWith("audio/")) {
            alert("Please upload a valid audio file.");
            return;
        }
        onFileSelect(file);
    };

    return (
        <div
            className={`relative w-full flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-colors ${dragActive ? 'border-primary bg-primary/5' : 'border-gray-300 bg-gray-50'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleChange}
                accept="audio/*"
            />

            <div className="flex flex-col items-center text-center space-y-2 pointer-events-none">
                <div className="p-3 bg-white rounded-full shadow-sm">
                    <Upload className="w-6 h-6 text-primary" />
                </div>
                <p className="text-lg font-medium text-gray-700">
                    Click to upload or drag and drop
                </p>
                <p className="text-sm text-gray-500">
                    MP3, WAV, M4A (Max 10MB)
                </p>
            </div>
        </div>
    );
}
