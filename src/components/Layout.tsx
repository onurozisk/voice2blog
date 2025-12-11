import type { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-4xl space-y-8">
                <header className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                        Voice<span className="text-primary">2Blog</span>
                    </h1>
                    <p className="mt-2 text-lg text-gray-600">
                        Turn your ramblings into polished blog posts with Gemini AI.
                    </p>
                </header>

                <main className="glass rounded-xl p-8 bg-white/70">
                    {children}
                </main>

                <footer className="text-center text-gray-400 text-sm mt-8">
                    <p>&copy; {new Date().getFullYear()} Voice2Blog - Powered by Google Gemini</p>
                </footer>
            </div>
        </div>
    );
}
