import { useState } from "react";
import { Layout } from "./components/Layout";
import { AudioRecorder } from "./components/AudioRecorder";
import { FileUpload } from "./components/FileUpload";
import { Button } from "./components/ui/Button";
import { processAudioWithGemini } from "./services/workflow";
import { saveBlogPostToHistory } from "./services/storage";
import type { BlogPost, ProcessingStatus } from "./types";
import { Sparkles, FileText, AlertCircle, Copy, Check } from "lucide-react";

function App() {
  const [activeTab, setActiveTab] = useState<'record' | 'upload'>('record');
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [result, setResult] = useState<BlogPost | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleProcess = async (blob: Blob | File) => {
    setStatus('processing');
    setError(null);
    try {
      const response = await processAudioWithGemini(blob);
      if (response.success && response.blogPost) {
        setResult(response.blogPost);
        // Antigravity Protocol: Persist data immediately
        saveBlogPostToHistory(response.blogPost).catch(console.error);
        setStatus('completed');
      } else {
        throw new Error(response.error || "Failed to generate blog post.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setStatus('error');
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(`# ${result.title}\n\n${result.content}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const reset = () => {
    setResult(null);
    setStatus('idle');
    setError(null);
  };

  return (
    <Layout>
      {status === 'idle' || status === 'error' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-center space-x-4 border-b border-gray-200 pb-4">
            <button
              onClick={() => setActiveTab('record')}
              className={`pb-2 px-4 text-lg font-medium transition-colors border-b-2 ${activeTab === 'record'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              Record Audio
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`pb-2 px-4 text-lg font-medium transition-colors border-b-2 ${activeTab === 'upload'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              Upload File
            </button>
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'record' ? (
              <AudioRecorder onRecordingComplete={handleProcess} />
            ) : (
              <FileUpload onFileSelect={handleProcess} />
            )}
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 p-4 flex items-start">
              <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 mr-3" />
              <div className="text-sm text-red-700">
                <h3 className="font-medium">Error Processing Audio</h3>
                <p>{error}</p>
                <p className="mt-2 text-xs text-red-500">Check your API Key configuration in .env</p>
              </div>
            </div>
          )}
        </div>
      ) : status === 'processing' ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-in fade-in duration-500">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800">Processing with Gemini...</h2>
          <p className="text-gray-500 text-center max-w-md">
            We are transcribing your audio and crafting a beautiful blog post. This may take a few moments.
          </p>
        </div>
      ) : (
        <div className="space-y-6 animate-in zoom-in-95 duration-500">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-bold flex items-center text-gray-800">
              <FileText className="w-6 h-6 mr-3 text-primary" />
              Generated Blog Post
            </h2>
            <div className="flex space-x-3">
              <Button variant="secondary" size="sm" onClick={reset}>
                New Post
              </Button>
              <Button size="sm" onClick={copyToClipboard} className={copied ? "bg-green-600" : ""}>
                {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? "Copied" : "Copy Markdown"}
              </Button>
            </div>
          </div>

          <article className="prose prose-lg max-w-none text-gray-800">
            <h1 className="text-3xl font-extrabold mb-4 text-gray-900">{result?.title}</h1>
            <div className="whitespace-pre-wrap leading-relaxed">
              {result?.content}
            </div>
          </article>
        </div>
      )}
    </Layout>
  );
}

export default App;
