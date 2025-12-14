"use client";

import NetworkMap from "@/components/NetworkMap";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-8">Visual Network Mapper</h1>
      </div>
      <div className="w-full h-[800px] border border-gray-300 rounded-lg overflow-hidden">
        <NetworkMap />
      </div>
    </main>
  );
}
