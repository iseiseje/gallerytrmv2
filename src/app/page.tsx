export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-2 dark:bg-[#020d1a] p-8">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-primary">Selamat Datang di GalleryTRM</h1>
        <p className="mb-8 text-lg text-gray-700 dark:text-gray-200">
          Platform galeri karya digital, AR/VR, dan website. Upload, kelola, dan tampilkan karya terbaikmu di dashboard NextAdmin!
        </p>
        <a
          href="/auth/sign-in"
          className="inline-block rounded-lg bg-primary px-8 py-3 text-lg font-semibold text-white shadow hover:bg-opacity-90 transition"
        >
          Login untuk Dashboard
        </a>
      </div>
    </main>
  );
} 