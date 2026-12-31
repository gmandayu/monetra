import { env } from '@/lib/env';

function App() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            <header className="border-b border-slate-200">
                <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
                    <a href="/" className="text-xl font-bold tracking-tight">
                        {env.VITE_APP_NAME.toLowerCase()}
                    </a>
                </div>
            </header>

            <div className="mx-auto max-w-7xl px-6 py-12">
                <h1 className="text-2xl font-semibold tracking-tight">Welcome to Monetra</h1>
                <p className="mt-2 text-sm text-slate-500">Your personal finance management workspace.</p>
            </div>
        </main>
    );
}

export default App;
