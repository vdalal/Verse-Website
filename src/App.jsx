import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ThesisSection from './components/ThesisSection';
import HowItWorks from './components/HowItWorks';
import Scenarios from './components/Scenarios';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <ThesisSection />
        <HowItWorks />
        <Scenarios />
      </main>
      <Footer />
    </div>
  );
}

export default App;
