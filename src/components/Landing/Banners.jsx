import { Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { BannerContext } from "../../context/bannerContext";
import BrandLoader from "../BrandLoader";
import { getImageUrl, normalizeLink } from "../../utils/urlHelpers";

export default function Banners() {
  const { banners, loading } = useContext(BannerContext);
  const API_URL = import.meta.env.VITE_API_URL;

  if (loading) {
    return <BrandLoader fullHeight label="Loading banners..." />;
  }

  if (!banners?.length) return null;

  return (
    <Carousel
      className="hero-banner"
      indicators
      controls={false}
      interval={4000}
      touch
      pause={false}
    >
      {banners.map((banner, index) => (
        <Carousel.Item key={banner._id || index}>
          <Link to={normalizeLink(banner.link)}>
            <img
              src={getImageUrl(banner.desktopImage, API_URL)}
              alt={banner.alt || "Fashion Collection"}
              className="d-none d-md-block hero-banner-img"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
            <img
              src={getImageUrl(banner.mobileImage, API_URL)}
              alt={banner.alt || "Fashion Collection"}
              className="d-block d-md-none hero-banner-img"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
