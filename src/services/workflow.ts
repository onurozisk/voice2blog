import type { WorkflowResponse } from '../types';

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

/**
 * Uploads audio blob to n8n webhook for Gemini processing.
 */
export async function processAudioWithGemini(audioBlob: Blob): Promise<WorkflowResponse> {
    if (!N8N_WEBHOOK_URL) {
        throw new Error("N8N Webhook URL is not configured.");
    }

    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    try {
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`Workflow failed: ${response.statusText}`);
        }

        const data = await response.json();
        return {
            success: true,
            blogPost: {
                title: data.title || "Untitled Post",
                content: data.content || "",
                createdAt: Date.now()
            }
        };
    } catch (error) {
        console.error("Gemini Workflow Error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error occurred"
        };
    }
}
