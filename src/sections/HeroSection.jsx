
import { fetchHeroContent } from "../services/api";
import { useContent } from "../hooks/useContent";

const HeroSection = () => {
  const { data, loading, error, retry } = useContent(fetchHeroContent);

  if (loading || !data) return <div>Loading...</div>;

  if (error) {
    return (
      <div>
        <p>Something went wrong</p>
        <button onClick={retry}>Retry</button>
      </div>
    );
  }

  return (
    <section className="hero">
      <div className="container">
        <h1>
          {data.headlinePrefix}{" "}<br></br>
          <span className="gradient-text">{data?.headlineGradient}</span>
        </h1>
        <div className="hero-para">
          <p>
            {data.subheadlinePrefix}{" "}
            <span className="highlight-text">{data?.subheadlineHighlight}</span>
            {data.subheadlineSuffix}
          </p>
        </div>

        <button className="cta-button">{data.cta}</button>
      </div>
    </section>
  );
};

export default HeroSection;