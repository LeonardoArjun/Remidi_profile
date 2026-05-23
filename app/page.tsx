import MindMap from "@/components/MindMap";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <span className="text-blue-700 font-semibold text-sm">
          Profil Pribadi
        </span>
        <a
          href="mailto:rizky.pratama@email.com"
          className="text-xs border border-blue-200 text-blue-700 rounded-lg px-3 py-1.5 hover:bg-blue-50 transition-colors"
        >
          Hubungi Saya
        </a>
      </header>

      <MindMap />

      <footer className="border-t border-gray-100 py-4 text-center text-xs text-gray-400">
        ©2026 Leonardo Arjuna
      </footer>
    </main>
  );
}
