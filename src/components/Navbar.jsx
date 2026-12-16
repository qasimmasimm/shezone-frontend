import { useState, useRef, useEffect, useContext } from "react";
import {
  Navbar,
  Container,
  Nav,
  NavDropdown,
  Accordion,
  Offcanvas,
  Form,
} from "react-bootstrap";

import { FaRegUser, FaBars } from "react-icons/fa";
import { FiShoppingBag, FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

import Cart from "./cart";
import { CategoryContext } from "../context/categoriesContext";
import { ProductsContext } from "../context/ProductContext";
import { UserContext } from "../context/UserContext";
import { AnnouncementContext } from "../context/announcemnetbar.context";
import {
  getCategoryPath,
  getProductPath,
  getImageUrl,
  normalizeLink,
} from "../utils/urlHelpers";

function MegaMenu({ menuKey, menu, openMenu, onEnter, onLeave, links }) {
  const images =
    menuKey === "ready"
      ? [
          {
            image: "/images/p1.webp",
            title: "READY TO WEAR",
            path: "/shop/ready-to-wear",
          },
          {
            image: "/images/formal-edit.webp",
            title: "FORMAL EDIT",
            path: "/shop/formal-wear",
          },
        ]
      : [
          {
            image: "/images/p3.jfif",
            title: "2 PIECE SUITS",
            path: "/shop/2-piece",
          },
          {
            image: "/images/3-piece-suits.webp",
            title: "3 PIECE SUITS",
            path: "/shop/3-piece",
          },
        ];

  return (
    <NavDropdown
      title={menu.title}
      id={`${menuKey}-mega-menu`}
      show={openMenu === menuKey}
      onMouseEnter={() => onEnter(menuKey)}
      onMouseLeave={onLeave}
      className="mega-dropdown"
      autoClose="outside"
    >
      <div
        className="mega-menu-content d-flex gap-4 p-3"
        onMouseEnter={() => onEnter(menuKey)}
        onMouseLeave={onLeave}
      >
        <div className="mega-links flex-fill">
          <h6>{menu.heading}</h6>

          {links.map((item) => (
            <Link
              key={item._id}
              to={getCategoryPath(item)}
              className="mega-link"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to={menuKey === "ready" ? "/shop/ready-to-wear" : "/shop"}
            className="mega-link fw-semibold"
          >
            View All
          </Link>
        </div>
        <div className="mega-menu-images d-flex gap-3">
          {images.map((item) => (
            <Link to={item.path} key={item.title} className="mega-image">
              <img src={item.image} alt={item.title} loading="lazy" />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </NavDropdown>
  );
}
function SearchResults({ results, onSelect, apiUrl }) {
  if (!results.length) {
    return <div className="search-no-results">No products found.</div>;
  }

  return (
    <div className="search-results">
      {results.map((product) => (
        <Link
          key={product._id || product.id}
          to={getProductPath(product)}
          className="search-result-item"
          onClick={onSelect}
        >
          <img
            src={getImageUrl(product.images?.[0], apiUrl)}
            alt={product.name}
            className="search-result-image"
            loading="lazy"
          />

          <div className="flex-grow-1">
            <p className="search-result-name mb-1">{product.name}</p>

            <p className="search-result-price mb-0">
              Rs. {Number(product.price).toLocaleString("en-PK")}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function NavBar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeTimer = useRef(null);
  const searchAreaRef = useRef(null);

  const { category = [] } = useContext(CategoryContext);
  const {
    products = [],
    API_URL,
    cartCount,
    isCartOpen,
    openCart,
    closeCart,
  } = useContext(ProductsContext);
  const { Announcement } = useContext(AnnouncementContext);
  const { user } = useContext(UserContext);
  const announcement = Announcement?.[0];

  const readyCategories = category.slice(0, 5);
  const collectionCategories = category.slice(5, 10);

  const maxisCategory = category[10];
  const kurtasCategory = category[11];
  const saleCategory = category[12];

  const toggleSearch = () => {
    setShowSearch((previous) => {
      if (previous) {
        setSearchQuery("");
        return false;
      }

      return true;
    });

    setShowMobileMenu(false);
  };

  const closeSearch = () => {
    setShowSearch(false);
    setSearchQuery("");
  };

  const searchResults = searchQuery.trim()
    ? products
        .filter((product) =>
          product.name
            ?.toLowerCase()
            .includes(searchQuery.trim().toLowerCase()),
        )
        .slice(0, 6)
    : [];

  const handleMouseEnter = (menu) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    clearTimeout(closeTimer.current);

    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
    }, 200);
  };

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchAreaRef.current &&
        !searchAreaRef.current.contains(event.target)
      ) {
        closeSearch();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSearch();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  const menus = {
    ready: {
      title: "Ready to Wear",
      heading: "READY TO WEAR",
      links: readyCategories,
      images: [
        {
          src: "/images/p1.webp",
          title: "READY TO WEAR",
          path: "/shop",
        },
        {
          src: "/images/formal-edit.webp",
          title: "FORMAL EDIT",
          path: "/shop/formal-wear",
        },
      ],
    },

    collections: {
      title: "Collections",
      heading: "SHOP BY STYLE",
      links: collectionCategories,
      images: [
        {
          src: "/images/p3.jfif",
          title: "2 PIECE SUITS",
          path: "/shop/2-piece-suits",
        },
        {
          src: "/images/3-piece-suits.webp",
          title: "3 PIECE SUITS",
          path: "/shop/3-piece-suits",
        },
      ],
    },
  };
  const MobileCategoryLinks = ({ items }) => (
    <>
      {items.map((item) => (
        <Link
          key={item._id}
          to={getCategoryPath(item)}
          className="mobile-sub-link"
          onClick={closeMobileMenu}
        >
          {item.name}
        </Link>
      ))}
    </>
  );

  const IndividualCategoryLink = ({ item }) => {
    if (!item) return null;

    return (
      <Nav.Link as={Link} to={getCategoryPath(item)} onClick={closeMobileMenu}>
        {item.name}
      </Nav.Link>
    );
  };

  return (
    <div ref={searchAreaRef}>
      <div className="top-bar text-center text-light py-1">
        {announcement && (
          <Link to={announcement.link} className="text-decoration-none">
            <small className="fw-light">{announcement.text}</small>{" "}
            <span className="fw-semibold text-decoration-underline ">
              {announcement.link.split("/").pop().replaceAll("-", " ")}
            </span>
          </Link>
        )}
      </div>

      <Navbar
        className="she-navbar border-bottom sticky-top"
        style={{ top: 0, zIndex: 1030 }}
      >
        <Container fluid className="mx-2">
          <div className="mobile-header d-flex d-lg-none align-items-center justify-content-between w-100">
            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setShowMobileMenu(true)}
              aria-label="Open navigation menu"
            >
              <FaBars />
            </button>

            <Navbar.Brand as={Link} to="/" className="logo">
              <img src="/L.png" alt="She Zone" className="navbar-logo" />
            </Navbar.Brand>

            <Nav className="nav-actions flex-row align-items-center">
              <Nav.Link
                as="button"
                onClick={toggleSearch}
                aria-label="Search products"
                className="border-0 bg-transparent"
              >
                <FiSearch size={20} />
              </Nav.Link>

              <Nav.Link
                as={Link}
                to={user?.role === "admin" ? "/admin" : "/login"}
                aria-label="Account"
              >
                <FaRegUser size={19} />
              </Nav.Link>

              <Nav.Link
                as="button"
                onClick={openCart}
                aria-label="Open shopping cart"
                className="border-0 bg-transparent position-relative"
              >
                <FiShoppingBag size={20} />
                {cartCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                    style={{ fontSize: "9px" }}
                  >
                    {cartCount}
                  </span>
                )}
              </Nav.Link>
            </Nav>
          </div>
          <div className="desktop-header d-none d-lg-flex align-items-center w-100">
            <Navbar.Brand as={Link} to="/" className="logo">
              <img src="/L.png" alt="She Zone" className="navbar-logo" />
            </Navbar.Brand>

            <Nav className="desktop-nav mx-auto align-items-center">
              <Nav.Link as={Link} to="/shop">
                Discover
              </Nav.Link>
              {Object.entries(menus).map(([key, menu]) => (
                <MegaMenu
                  key={key}
                  menuKey={key}
                  menu={menu}
                  openMenu={openMenu}
                  onEnter={handleMouseEnter}
                  onLeave={handleMouseLeave}
                  links={menu.links}
                />
              ))}
              <IndividualCategoryLink item={maxisCategory} />

              <IndividualCategoryLink item={kurtasCategory} />

              <IndividualCategoryLink item={saleCategory} />
            </Nav>
            <Nav className="nav-actions flex-row align-items-center">
              <Nav.Link
                as="button"
                onClick={toggleSearch}
                aria-label="Search products"
                className="border-0 bg-transparent"
              >
                <FiSearch size={20} />
              </Nav.Link>

              <Nav.Link
                as={Link}
                to={user?.role === "admin" ? "/admin" : "/login"}
                aria-label="Account"
              >
                <FaRegUser size={19} />
              </Nav.Link>

              <Nav.Link
                as="button"
                onClick={openCart}
                aria-label="Open shopping cart"
                className="border-0 bg-transparent position-relative"
              >
                <FiShoppingBag size={20} />
                {cartCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                    style={{ fontSize: "9px" }}
                  >
                    {cartCount}
                  </span>
                )}
              </Nav.Link>
            </Nav>
          </div>
        </Container>
      </Navbar>
      {showSearch && (
        <section className="navbar-search-section">
          <Container>
            <Form
              className="navbar-search-box"
              onSubmit={(event) => event.preventDefault()}
            >
              <Form.Control
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="navbar-search-input"
                autoFocus
                aria-label="Search products by name"
              />

              <button
                type="button"
                className="search-close-btn"
                onClick={closeSearch}
                aria-label="Close search"
              >
                &times;
              </button>
            </Form>

            {searchQuery.trim() && (
              <SearchResults
                results={searchResults}
                onSelect={closeSearch}
                apiUrl={API_URL}
              />
            )}
          </Container>
        </section>
      )}
      <Cart show={isCartOpen} onHide={closeCart} />
      <Offcanvas
        show={showMobileMenu}
        onHide={closeMobileMenu}
        placement="start"
        className="mobile-offcanvas"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <Navbar.Brand as={Link} to="/" className="logo">
              <img src="/L.png" alt="She Zone" className="navbar-logo" />
            </Navbar.Brand>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column mobile-menu">
            <Nav.Link as={Link} to="/shop" onClick={closeMobileMenu}>
              Discover All
            </Nav.Link>
            <Accordion flush>
              <Accordion.Item eventKey="ready">
                <Accordion.Header>Ready to Wear</Accordion.Header>
                <Accordion.Body>
                  <MobileCategoryLinks items={readyCategories} />

                  <Link
                    to="/shop/ready-to-wear"
                    className="mobile-sub-link fw-semibold"
                    onClick={closeMobileMenu}
                  >
                    View All
                  </Link>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="collections">
                <Accordion.Header>Collections</Accordion.Header>
                <Accordion.Body>
                  <MobileCategoryLinks items={collectionCategories} />
                  <Link
                    to="/shop"
                    className="mobile-sub-link fw-semibold"
                    onClick={closeMobileMenu}
                  >
                    View All
                  </Link>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
            <IndividualCategoryLink item={maxisCategory} />
            <IndividualCategoryLink item={kurtasCategory} />
            <IndividualCategoryLink item={saleCategory} />
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}
