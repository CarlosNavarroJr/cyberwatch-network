import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LatestNews from "./components/LatestNews";
import VideoGallery from "./components/VideoGallery";
import Newsletter from "./components/Newsletter";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { featuredArticle } from "./data/featuredArticle";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero article={featuredArticle} />

        <LatestNews />

        <VideoGallery />

        <Newsletter />

        <About />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
