import Header from './components/Header';
import Hero from './components/Hero';
import Demo from './components/Demo';
import Features from './components/Features';

import Working from './components/Working';
import BottomCTA from './components/BottomCTA';
import Footer from './components/Footer';


import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>

        <Hero />
        <Features />
        <Working />
        <Demo />
        <BottomCTA />

      </main>
      <Footer />
    </div>
  );
}

export default App;
