import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ScrollFx from "./components/ScrollFx";
import { DiecutFilter } from "./components/Stickers";

export default function App() {
  return (
    <>
      <DiecutFilter />
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <ScrollFx />
    </>
  );
}
