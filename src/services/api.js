import data from "../data/content.json";

export const fetchHeroContent = async () => {
  return new Promise((res) => {
    setTimeout(() => res(data.hero), 1200);
  });
};

export const fetchFeaturesContent = async () => {
  return new Promise((res) => {
    setTimeout(() => res(data.featuresSection), 1200);
  });
};