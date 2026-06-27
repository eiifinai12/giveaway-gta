import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-600 via-purple-700 to-black flex items-center justify-center py-10">
      <div className="text-center text-white px-6 max-w-5xl">

        <Image
          src="/images/gta6.jpg"
          alt="GTA VI Ultimate Edition"
          width={1200}
          height={675}
          className="rounded-3xl shadow-2xl mb-8 mx-auto w-full max-w-5xl"
        />

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          🎮 GTA VI Ultimate Edition Giveaway
        </h1>

        <p className="text-xl mb-8 max-w-2xl mx-auto">
          ¡Participa para ganar una copia de <strong>GTA VI Ultimate Edition</strong> totalmente GRATIS!
          <br />
          Invita a tus amigos y aumenta tus posibilidades de ganar.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button className="bg-yellow-400 text-black px-8 py-4 rounded-xl text-xl font-bold hover:bg-yellow-300 transition">
            🎟️ Participar Ahora
          </button>

          <a
            href="https://www.tiktok.com/@eifinai12"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black border-2 border-white px-8 py-4 rounded-xl text-xl font-bold hover:bg-white hover:text-black transition inline-flex items-center justify-center"
          >
            📲 Sígueme en TikTok
          </a>

        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold">
            🏆 Premio
          </h2>

          <p className="text-lg mt-3">
            1 ganador recibirá una copia de
            <br />
            <strong>GTA VI Ultimate Edition.</strong>
          </p>
        </div>

      </div>
    </main>
  );
    }