import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller.";
import OurPoliy from "../components/OurPoliy";
import NewsletterBox from "../components/NewsletterBox";

const Home = () => {
  return (
    <div>
      Home
      <Hero />
      <LatestCollection />
      <BestSeller />
      <OurPoliy />
      <NewsletterBox />
    </div>
  );
};

export default Home;
