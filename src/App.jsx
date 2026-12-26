import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LatestNews from "./components/LatestNews";
import VideoGallery from "./components/VideoGallery";
import Newsletter from "./components/Newsletter";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { featuredArticle } from "./data/featuredArticle";
import { useNews } from "./hooks/useNews";

import "./App.css";

function App() {
  const { articles, isLoading, error, cacheStatus, retry } = useNews();

  const liveFeaturedArticle = articles.find(
    (article) => article.title && article.url && article.description,
  );

  const heroArticle = liveFeaturedArticle ?? featuredArticle;

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero article={heroArticle} isLive={Boolean(liveFeaturedArticle)} />

        <LatestNews
          articles={articles}
          isLoading={isLoading}
          error={error}
          cacheStatus={cacheStatus}
          onRetry={retry}
        />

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
