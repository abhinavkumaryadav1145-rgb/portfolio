import { Canvas } from "@react-three/fiber";
import { Navbar } from "./Navbar";
import { Stars } from "../3d/ThreeBackground"; // I'll fix the export in ThreeBackground.tsx
import { Suspense } from "react";
import { Loader } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground relative overflow-hidden">
      {/* Noise Overlay */}
      <div className="bg-noise" />
      
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Suspense fallback={null}>
            <Stars />
          </Suspense>
        </Canvas>
      </div>

      <Navbar />

      <main className="relative z-10 pt-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[calc(100vh-6rem)] flex flex-col">
        {children}
      </main>
      
      <div className="fixed bottom-4 right-4 z-50 font-mono text-xs text-white/20 pointer-events-none">
        SYS.READY // V.2.0.25
      </div>
    </div>
  );
}
