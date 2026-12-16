import { Link } from "react-router-dom";

export default function TopPicksBanner() {
  return (
    <div className="w-100 ">
      <Link to="/shop" className="d-block w-100">
        <img
          src="/images/toppick.webp"
          alt="Top Picks Ready to Wear Collection"
          className="w-100 d-block object-fit-cover"
          loading="lazy"
        />
      </Link>
    </div>
  );
}