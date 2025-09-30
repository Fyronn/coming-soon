import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center p-4 bg-background">
      <div className="mx-auto w-full max-w-xl text-center">
        
        <div className="mt-4 flex items-center justify-center">
          <Image src="/edix-logo.png" alt="EDİX logo" width={300} height={20} priority />
        </div>
        
        <div className="mt-5 flex items-center justify-center gap-3">
          
        </div>
        
      </div>
    </main>
  );
}
