import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import MenuBoard from './components/MenuBoard.jsx';
import About from './components/About.jsx';
import Branches from './components/Branches.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <MenuBoard />
        <About />
        <Branches />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
