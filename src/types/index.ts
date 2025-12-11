export interface BlogPost {
    title: string;
    content: string; // Markdown
    tags?: string[];
    createdAt: number;
}

export type ProcessingStatus = 'idle' | 'recording' | 'uploading' | 'processing' | 'completed' | 'error';

export interface WorkflowResponse {
    success: boolean;
    blogPost?: BlogPost;
    error?: string;
}
