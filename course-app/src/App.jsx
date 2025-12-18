import React from 'react';
import {
  Header,
  Hero,
  Features,  // ← IMPORT FEATURES
  About,
  Courses,
  Testimonials,
  Subscription,
  Footer
} from './components';
import './styles/global.css';
import './styles/variables.css';
import styles from './App.module.css';

function App() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={styles.app}>
      <Header onNavigate={scrollToSection} />

      <main className={styles.mainContent}>
        <section id="home">
          <Hero />
        </section>

        <section id="features">
          <Features /> 
        </section>

        <section id="about">
          <About />
        </section>

        <section id="courses">
          <Courses />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="subscribe">
          <Subscription />
        </section>
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

export default App;