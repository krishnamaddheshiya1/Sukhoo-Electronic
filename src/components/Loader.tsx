"use client";

import React, { useEffect, useState } from "react";

export const Loader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);

  const logs = [
    "INITIALIZING COLD CORE ENVIRONMENT...",
    "BOOTING REACT APPLICATION ENVIRONMENT...",
    "ESTABLISHING SYSTEM INTERFACE...",
    "POPULATING QUANTUM CATALOG...",
    "SYSTEM SECURE - STATUS READY"
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setLoadingComplete(true), 600);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const logInterval = setInterval(() => {
      setLogIndex((prev) => (prev < logs.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => clearInterval(logInterval);
  }, []);

  if (loadingComplete) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508] font-mono text-[#00E5FF]">
      {/* Grid Pattern */}
      <div className="tech-grid absolute inset-0 opacity-10" />

      {/* Center Hologram Container */}
      <div className="relative flex flex-col items-center max-w-md w-full px-6">
        <h1 className="font-orbitron text-3xl font-extrabold tracking-widest text-white mb-2 text-glow text-center">
          SUKKHOO ELECTRONIC
        </h1>
        <p className="text-xs text-accent/60 tracking-[0.3em] uppercase mb-10 text-center">
          Premium Tech Showroom v2.35
        </p>

        {/* Loading Progress Frame */}
        <div className="w-full h-[60px] border border-accent/20 bg-accent/5 rounded px-4 py-2 relative hologram-scan flex flex-col justify-between">
          <div className="flex justify-between text-xs font-semibold">
            <span>STATUS: {progress < 100 ? "LOADING..." : "READY"}</span>
            <span className="text-white">{progress}%</span>
          </div>
          {/* Progress fill */}
          <div className="w-full bg-accent/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-accent h-full shadow-[0_0_10px_#00E5FF] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* System Logs */}
        <div className="w-full mt-6 h-12 flex items-center justify-center text-center">
          <span className="text-[10px] tracking-wider text-accent/80 transition-opacity duration-300">
            &gt; {logs[logIndex]}
          </span>
        </div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-accent/40" />
      <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-accent/40" />
      <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-accent/40" />
      <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-accent/40" />
    </div>
  );
};
