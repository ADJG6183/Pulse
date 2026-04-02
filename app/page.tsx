import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TwinChart from "@/components/TwinChart";
import Trajectory from "@/components/Trajectory";

export default function Home() {
  return (
    <main className="bg-background min-h-screen">
      <Hero />
      <Features />
      <TwinChart />
      <Trajectory />
    </main>
  );
}
