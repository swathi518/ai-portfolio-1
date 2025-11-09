// app/page.tsx (or app/page.tsx)
import ChatBox from "./components/ChatBox";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full">
        <h1 className="text-2xl font-semibold mb-4">Ask about my Portfolio</h1>
        <ChatBox />
      </div>
    </main>
  );
}