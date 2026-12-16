import { Link } from "react-router-dom";

export default function BestSellersBanner() {
  return (
    <div className="w-100 mb-4 mb-md-5">
      <Link to="/shop/best-sellers" className="d-block w-100">
        <img
          src="/images/bestseller.webp"
          alt="Best Sellers Collection"
          className="w-100 d-block object-fit-cover"
          loading="lazy"
        />
      </Link>
    </div>
  );
}
