export default function BrandLoader({ fullHeight = false, size = 90, label = "Loading..." }) {
  return (
    <div
      className={`d-flex flex-column align-items-center justify-content-center w-100 ${
        fullHeight ? "py-5 my-5" : "py-4"
      }`}
      role="status"
      aria-label={label}
    >
      <img
        src="/L.png"
        alt="She Zone"
        className="brand-loader-img"
        style={{ width: `${size}px`, height: "auto" }}
      />
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
