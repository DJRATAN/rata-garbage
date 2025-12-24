import { Hero } from "./components/home/Hero";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      {/* ... other sections would go here ... */}
      <Footer />
    </main>
  );
}