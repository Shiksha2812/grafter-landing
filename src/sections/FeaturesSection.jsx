import { useContent } from "../hooks/useContent";
import { fetchFeaturesContent } from "../services/api";
import Skeleton from "../components/Skeleton";
import Carousel from "../components/Carousel";

const FeaturesSection = () => {
  const { data, loading, error, retry } = useContent(fetchFeaturesContent);

  if (loading || !data) return <div>Loading...</div>;

  if (loading) {
    return (
      <div className="grid">
        {[1, 2, 3].map((item) => (
          <Skeleton key={item} />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="error">
        <p>Something went wrong</p>
        <button onClick={retry}>Retry</button>
      </div>
    );
  }

  return (
    <section className="features fade-in">
      <div className="container">
        <div className="title-wrapper">
          <div className="shape circle">
            <img src="/images/circle.png" alt="Circle" />
          </div>
          <h2>
            {data.titlePrefix}{" "}
            <span className="highlight">{data.titleHighlight}</span>{" "}
            {data.titleSuffix}
          </h2>
          <div className="shape rectangle">
            <img src="/images/rectangle.png" alt="Rectangle" />
          </div>
        </div>
        <div className="subtitle-wrapper">
          <p className="subtitle">{data.subtitle}</p>
        </div>

        <div className="features-image">
          <img src="/images/line.png" alt="Line" />
        </div>

        <Carousel items={data.products} />
      </div>
    </section>
  );
};

export default FeaturesSection;