import { useEffect, useState } from "react";

// Client-only wrapper for Globe3D component
// This prevents SSR errors with Three.js libraries
export function ClientOnlyGlobe3D() {
  const [Globe3DComponent, setGlobe3DComponent] = useState<any>(null);
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(typeof window !== 'undefined');
  }, []);

  useEffect(() => {
    if (!isBrowser) return;

    // Dynamically import Globe3D only on client side
    import("./globe-3d").then((module) => {
      setGlobe3DComponent(() => module.Globe3D);
    }).catch((error) => {
      console.error("Error loading Globe3D:", error);
    });
  }, [isBrowser]);

  // Show loading placeholder during SSR or while loading
  if (!isBrowser || !Globe3DComponent) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 text-sm">Loading 3D Globe...</p>
        </div>
      </div>
    );
  }

  return <Globe3DComponent />;
}
