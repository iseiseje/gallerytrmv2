export default function SignInLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-2 dark:bg-[#020d1a]">
          {children}
        </div>
      </body>
    </html>
  );
} 