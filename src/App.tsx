import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Discography from "./components/Discography";
import Quotes from "./components/Quotes";
import Milestones from "./components/Milestones";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink font-body text-ivory">
      <div className="noise-overlay" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Discography />
        <Quotes />
        <Milestones />
      </main>
      <Footer />
    </div>
  );
}
