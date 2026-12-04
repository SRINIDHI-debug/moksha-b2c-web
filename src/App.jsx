
import { useEffect, useState } from "react";
import "./App.css";


const products = [
  {
    id: 1,
    name: "Multiflora Honey",
    jar: "Multiflora Honey",
    type: "THE EVERYDAY CLASSIC",
    price: 699,
    pack: "Pack size to be confirmed",
    description:
      "Experience the natural goodness of honey sourced from diverse blossoms of the Himalayan region in Uttarakhand.",
  },
  {
    id: 2,
    name: "Wildflower Raw Honey",
    jar: "Wildflower Raw Honey",
    type: "FLORAL NOTES",
    price: 1199,
    pack: "Select pack size once confirmed",
    description:
      "A distinctive raw honey sourced from the Pathri Forest region of Haridwar, Uttarakhand.",
  },
  {
    id: 3,
    name: "Sunflower Honey",
    jar: "Sunflower Honey",
    type: "GOLDEN DELIGHT",
    price: 1199,
    pack: "1 kg",
    description:
      "A naturally sweet honey with a delicate floral aroma and a golden character.",
  },
];

const images = {
  "Multiflora Honey":
    "https://static.wixstatic.com/media/e2e50e_a2847c2c7f90401f8b0a86d4e06effed~mv2.png/v1/fill/w_498,h_498,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e2e50e_a2847c2c7f90401f8b0a86d4e06effed~mv2.png",
  "Wildflower Raw Honey":
    "https://static.wixstatic.com/media/ee8be0_c4dd20015baa4ecfab7300a9a3b39f8a~mv2.jpg/v1/fill/w_498,h_501,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ee8be0_c4dd20015baa4ecfab7300a9a3b39f8a~mv2.jpg",
  "Sunflower Honey":
    "https://static.wixstatic.com/media/e2e50e_4e66f7d8890c44029806596bbb7f4bfd~mv2.png/v1/fill/w_498,h_498,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e2e50e_4e66f7d8890c44029806596bbb7f4bfd~mv2.png",
};

function Jar({ name }) {
  return (
    <div className="real-product-image">
      <img src={images[name]} alt={name} />
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState("");
  const [payment, setPayment] = useState("UPI");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  function notify(message) {
    setToast(message);
  }

  function navigate(id) {
    setPage("home");
    setSelectedProduct(null);
    setCartOpen(false);

    setTimeout(() => {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }

  function addToCart(product, amount = 1) {
    setCart((current) => {
      const found = current.find(
        (item) => item.id === product.id
      );

      if (found) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...current, { ...product, quantity: amount }];
    });

    notify(`${product.name} added to cart`);
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setQuantity(1);
    setPage("product");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCheckout() {
    setCartOpen(false);
    setPage("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function placeOrder(event) {
    event.preventDefault();
    setCart([]);
    setPage("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitDemoForm(event, message) {
    event.preventDefault();
    event.target.reset();
    notify(message);
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("home")}>
          MOKSHA<span>®</span>
        </div>

        <div className="nav-links">
          {[
            ["Home", "home"],
            ["Our Honey", "collection"],
            ["Our Story", "story"],
            ["Lab Reports", "lab-reports"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={(e) => {
                e.preventDefault();
                navigate(id);
              }}
            >
              {label}
            </a>
          ))}
        </div>

        <button
          className="cart"
          onClick={() => setCartOpen(true)}
        >
          Cart ({cartCount}) ↗
        </button>
      </nav>

      {/* PRODUCT DETAILS */}
      {page === "product" && selectedProduct && (
        <section className="product-detail">
          <button
            className="back-button"
            onClick={() => navigate("collection")}
          >
            ← BACK TO COLLECTION
          </button>

          <div className="detail-layout">
            <div className="detail-visual">
              <Jar name={selectedProduct.jar} />
              <span className="detail-image-caption">
                MOKSHA · NATURE'S GOLD
              </span>
            </div>

            <div className="detail-info">
              <p className="eyebrow">{selectedProduct.type}</p>
              <h1>{selectedProduct.name}</h1>

              <div className="detail-price">
                ₹{selectedProduct.price.toLocaleString("en-IN")}
              </div>

              <p className="detail-description">
                {selectedProduct.description}
              </p>

              <div className="detail-divider"></div>

              <p className="detail-label">PACK SIZE</p>
              <div className="pack-display">
                {selectedProduct.pack}
              </div>

              <p className="detail-small-note">
                Pack information requires confirmation before a real purchase.
              </p>

              <p className="detail-label">QUANTITY</p>

              <div className="detail-quantity">
                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                >
                  −
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)}>
                  +
                </button>
              </div>

              <button
                className="detail-add-button"
                onClick={() =>
                  addToCart(selectedProduct, quantity)
                }
              >
                ADD TO CART — ₹
                {(selectedProduct.price * quantity).toLocaleString("en-IN")}
              </button>

              <div className="detail-features">
                <p>✧ Carefully sourced honey</p>
                <p>✧ Inspired by nature</p>
                <p>✧ A little golden goodness for your home</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CHECKOUT */}
      {page === "checkout" && (
        <section className="checkout-page">
          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← CONTINUE SHOPPING
          </button>

          <div className="checkout-heading">
            <p className="eyebrow">ALMOST YOURS</p>
            <h1>
              Complete your <em>order.</em>
            </h1>
            <p>A few details before your honey reaches home.</p>
          </div>

          <div className="checkout-layout">
            <form className="checkout-card" onSubmit={placeOrder}>
              <h2>Delivery details</h2>

              <label>Full name</label>
              <input
                required
                placeholder="Your full name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
              />

              <label>Email address</label>
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
              />

              <label>Phone number</label>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                placeholder="10-digit mobile number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
              />

              <label>Delivery address</label>
              <textarea
                required
                rows="3"
                placeholder="House number, street and area"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
              />

              <div className="checkout-two-columns">
                <div>
                  <label>City</label>
                  <input
                    required
                    placeholder="City"
                    value={customer.city}
                    onChange={(e) =>
                      setCustomer({ ...customer, city: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>PIN code</label>
                  <input
                    required
                    pattern="[0-9]{6}"
                    inputMode="numeric"
                    placeholder="6 digits"
                    value={customer.pincode}
                    onChange={(e) =>
                      setCustomer({ ...customer, pincode: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="checkout-divider"></div>

              <h2>Choose payment method</h2>

              <div className="payment-options">
                {["UPI", "Credit / Debit Card", "Cash on Delivery"].map(
                  (method) => (
                    <label className="payment-option" key={method}>
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === method}
                        onChange={() => setPayment(method)}
                      />
                      {method}
                    </label>
                  )
                )}
              </div>

              <p className="prototype-notice">
                Prototype payment simulation. No real payment will be processed.
              </p>

              <button className="detail-add-button" type="submit">
                PLACE DEMO ORDER · ₹{total.toLocaleString("en-IN")}
              </button>
            </form>

            <aside className="checkout-card order-summary">
              <h2>Order summary</h2>

              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <span>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}

              <div className="checkout-divider"></div>

              <div className="summary-total">
                <span>Subtotal</span>
                <strong>₹{total.toLocaleString("en-IN")}</strong>
              </div>

              <p className="prototype-notice">
                Shipping charges and final prices are not configured.
              </p>
            </aside>
          </div>
        </section>
      )}

      {/* ORDER CONFIRMATION */}
      {page === "confirmation" && (
        <section className="checkout-page confirmation-page">
          <div className="checkout-card confirmation-card">
            <div className="confirmation-icon">✓</div>

            <p className="eyebrow">
              THANK YOU FOR CHOOSING MOKSHA
            </p>

            <h1>
              Your golden moment <em>begins here.</em>
            </h1>

            <p>
              Your demonstration order has been placed successfully.
              No payment was collected and no real order was submitted.
            </p>

            <div className="demo-order-number">
              MOKSHA · DEMO ORDER
            </div>

            <button
              className="detail-add-button"
              onClick={() => navigate("home")}
            >
              CONTINUE EXPLORING ↗
            </button>
          </div>
        </section>
      )}

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          {/* HERO */}
          <section className="hero" id="home">
            <div className="hero-glow"></div>

            <div className="hero-copy">
              <p className="eyebrow">
                NATURE'S GOLD · PURE BY NATURE
              </p>

              <h1>
                Golden goodness.
                <br />
                <em>Made by nature.</em>
              </h1>

              <p className="hero-description">
                Discover the beautiful simplicity of honey,
                crafted by nature and brought to your table.
              </p>

              <a className="explore" href="#collection">
                EXPLORE OUR HONEY <span>↗</span>
              </a>

              <div className="hero-note">
                A LITTLE WILD. A LOT OF WONDER.
              </div>
            </div>

            {/* FIXED HONEY IMAGE WRAPPER */}
            <div className="honey-world">
              <div className="honey-real-glow"></div>

              <img
  src="https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=1000"
  alt="Honey jar"
  style={{
    width: "100%",
    maxWidth: "500px",
    height: "auto"
  }}
/>

              <div className="world-caption">
                THE ART OF PURE HONEY
              </div>
            </div>

            <div className="hero-bottom">
              01 — DISCOVER THE WORLD OF MOKSHA
            </div>
          </section>

          {/* OUR STORY */}
          <section className="intro story-section" id="story">
            <div className="story-visual">
              <div className="story-image-glow"></div>

              <div className="story-honeycomb">
                <div className="story-hex hex-a"></div>
                <div className="story-hex hex-b"></div>
                <div className="story-hex hex-c"></div>
                <div className="story-hex hex-d"></div>
                <div className="story-hex hex-e"></div>

                <div className="story-center">
                  <span>THE ESSENCE</span>
                  <strong>M</strong>
                  <span>OF MOKSHA</span>
                </div>
              </div>

              <div className="story-side-note">
                NATURE · PURITY · GOLD
              </div>
            </div>

            <div className="story-content">
              <p className="eyebrow">
                OUR STORY · ROOTED IN NATURE
              </p>

              <h2>
                Nature has
                <br />
                its own way of
                <br />
                creating <em>gold.</em>
              </h2>

              <div className="story-line"></div>

              <p className="story-description">
                Every drop of honey carries a little story of nature.
                At Moksha, we celebrate the beauty of honey sourced
                from nature's blossoms and brought closer to your home.
              </p>

              <p className="story-signature">
                A LITTLE WILD. A LOT OF WONDER.
              </p>

              <a href="#collection" className="story-link">
                EXPLORE OUR COLLECTION ↗
              </a>
            </div>
          </section>

          {/* WHY MOKSHA */}
          <section className="why-moksha">
            <div className="why-heading">
              <p className="eyebrow">THE MOKSHA PROMISE</p>
              <h2>
                A little closer to <em>nature.</em>
              </h2>
              <p>Discover what makes every Moksha moment special.</p>
            </div>

            <div className="why-grid">
              <article className="why-card">
                <div className="why-icon">✳</div>
                <span>01</span>
                <h3>Nature Inspired</h3>
                <p>
                  Celebrating honey sourced from the beauty and diversity
                  of nature's blossoms.
                </p>
              </article>

              <article className="why-card">
                <div className="why-icon">✧</div>
                <span>02</span>
                <h3>Distinctive Flavours</h3>
                <p>
                  Explore different varieties of honey, each with its
                  own character and floral notes.
                </p>
              </article>

              <article className="why-card">
                <div className="why-icon">❋</div>
                <span>03</span>
                <h3>Golden Moments</h3>
                <p>
                  Bringing a little sweetness and a touch of nature
                  into your everyday rituals.
                </p>
              </article>
            </div>
          </section>

          {/* DISCOVER HONEY */}
          <section className="honey-discover">
            <div className="honey-discover-heading">
              <p className="eyebrow">A WORLD IN EVERY DROP</p>
              <h2>
                Discover the world
                <br />
                of <em>honey.</em>
              </h2>
              <p>
                Different blossoms. Different characters.
                One beautiful gift from nature.
              </p>
            </div>

            <div className="honey-discover-grid">
              {products.map((product, index) => (
                <article
                  className={`honey-world-card ${
                    [
                      "multiflora-world",
                      "wildflower-world",
                      "sunflower-world",
                    ][index]
                  }`}
                  key={product.id}
                  onClick={() => openProduct(product)}
                >
                  <div className="honey-card-number">
                    0{index + 1} / MOKSHA SELECT
                  </div>

                  <div className="honey-card-art">
                    <div className="honey-card-hex hex-one"></div>
                    <div className="honey-card-hex hex-two"></div>
                    <div className="honey-card-hex hex-three"></div>
                    <span className="honey-card-flower">
                      {["✿", "❋", "✺"][index]}
                    </span>
                  </div>

                  <div className="honey-card-copy">
                    <span>{product.type}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <button type="button">
                      DISCOVER THIS HONEY ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="honey-discover-footer">
              <span>THREE VARIETIES. THREE DISTINCT STORIES.</span>
              <a href="#collection">EXPLORE ALL HONEY ↗</a>
            </div>
          </section>

          {/* COLLECTION */}
          <section className="collection" id="collection">
            <div className="collection-heading">
              <div>
                <p className="eyebrow">THE MOKSHA COLLECTION</p>
                <h2>
                  Find your <em>gold.</em>
                </h2>
              </div>
              <span>DISCOVER THE COLLECTION ↗</span>
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-card-top">
                    <span className="product-number">
                      NO. {String(product.id).padStart(2, "0")}
                    </span>
                    <span className="product-badge">
                      MOKSHA SELECT
                    </span>
                  </div>

                  <div
                    className="product-image-click"
                    onClick={() => openProduct(product)}
                  >
                    <Jar name={product.jar} />
                  </div>

                  <div className="product-card-info">
                    <p className="product-type">{product.type}</p>
                    <h3>{product.name}</h3>

                    <div className="product-card-bottom">
                      <div className="product-price">
                        ₹{product.price.toLocaleString("en-IN")}
                      </div>
                      <button
                        className="quick-add-button"
                        onClick={() => addToCart(product)}
                      >
                        + QUICK ADD
                      </button>
                    </div>

                    <button
                      className="add-cart-button"
                      onClick={() => openProduct(product)}
                    >
                      DISCOVER MORE ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className="placeholder-note">
              Prices are prototype references. Pack sizes and final
              product details require confirmation.
            </p>
          </section>

          {/* LAB REPORTS */}
          <section className="lab-section" id="lab-reports">
            <div className="lab-heading">
              <p className="eyebrow">QUALITY & TRANSPARENCY</p>
              <h2>
                Know what's in your <em>honey.</em>
              </h2>
              <p>
                Explore the quality-testing methods associated with
                honey authenticity and composition.
              </p>
            </div>

            <div className="lab-grid">
              {[
                [
                  "01",
                  "NMR Profiling",
                  "A method used to study honey composition and support authenticity assessment.",
                ],
                [
                  "02",
                  "C3 / C4 Sugar Test",
                  "EA-IRMS testing helps assess the presence of certain added sugar sources.",
                ],
                [
                  "03",
                  "SMR Analysis",
                  "A quality assessment included in honey testing.",
                ],
                [
                  "04",
                  "Foreign Oligosaccharides",
                  "LC-HRMS analysis used to examine specific sugar profiles.",
                ],
              ].map(([number, title, description]) => (
                <article className="lab-card" key={number}>
                  <span>{number}</span>
                  <div className="lab-card-icon">✧</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <small>REPORT INFORMATION · DEMO</small>
                </article>
              ))}
            </div>

            <p className="lab-note">
              This prototype describes testing categories only.
              Actual laboratory certificates and report files must
              be supplied and verified before publication.
            </p>
          </section>

          {/* PRODUCT ENQUIRY */}
          <section className="enquiry-section" id="enquiry">
            <div className="enquiry-copy">
              <p className="eyebrow">LET'S TALK HONEY</p>
              <h2>
                Have a question about <em>our honey?</em>
              </h2>
              <p>
                Tell us what you'd like to know about our products
                and collection.
              </p>
            </div>

            <form
              className="enquiry-form"
              onSubmit={(e) =>
                submitDemoForm(
                  e,
                  "Thank you! Your demo enquiry has been received."
                )
              }
            >
              <label>Your name</label>
              <input required placeholder="Enter your name" />

              <label>Email address</label>
              <input
                required
                type="email"
                placeholder="Enter your email"
              />

              <label>Product of interest</label>
              <select defaultValue="" required>
                <option value="" disabled>
                  Select a honey variety
                </option>
                {products.map((p) => (
                  <option key={p.id}>{p.name}</option>
                ))}
                <option>General enquiry</option>
              </select>

              <label>Your message</label>
              <textarea
                required
                rows="4"
                placeholder="How can we help?"
              />

              <button type="submit">SEND ENQUIRY ↗</button>
            </form>
          </section>

          {/* FAQ */}
          <section className="faq-section">
            <div className="faq-heading">
              <p className="eyebrow">A LITTLE MORE TO KNOW</p>
              <h2>
                Curious about <em>honey?</em>
              </h2>
              <p>
                Some answers to help you discover the world of Moksha.
              </p>
            </div>

            <div className="faq-list">
              {[
                [
                  "What makes Moksha honey special?",
                  "Moksha celebrates different honey varieties sourced from nature's blossoms, each with its own distinctive character.",
                ],
                [
                  "Where is Moksha honey sourced from?",
                  "Our featured varieties include honey from the Himalayan region of Uttarakhand and the Pathri Forest region of Haridwar.",
                ],
                [
                  "What varieties are available?",
                  "Explore Multiflora Honey, Wildflower Raw Honey and Sunflower Honey.",
                ],
                [
                  "How should I store honey?",
                  "Keep honey in a tightly closed container in a cool, dry place, away from direct sunlight. Follow the product label.",
                ],
                [
                  "How can I place an order?",
                  "Explore the collection, add products to your cart and try the demonstration checkout.",
                ],
              ].map(([question, answer], index) => (
                <details className="faq-item" key={index}>
                  <summary>
                    <span>{question}</span>
                    <strong>+</strong>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* NEWSLETTER */}
          <section className="newsletter-section">
            <p className="eyebrow">A LITTLE GOLD IN YOUR INBOX</p>
            <h2>
              Stay close to <em>nature.</em>
            </h2>
            <p>
              Discover honey stories, new arrivals and little
              moments of sweetness.
            </p>

            <form
              className="newsletter-form"
              onSubmit={(e) =>
                submitDemoForm(
                  e,
                  "Thank you for your interest in Moksha!"
                )
              }
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
              />
              <button type="submit">JOIN US ↗</button>
            </form>

            <span className="newsletter-note">
              A little sweetness, occasionally. No spam.
            </span>
          </section>

          {/* CONTACT */}
          <section className="contact-section" id="contact">
            <div className="contact-copy">
              <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
              <h2>
                Let's get in <em>touch.</em>
              </h2>
              <p>Questions about Moksha honey? Send us a message.</p>

              <div className="contact-detail">
                <span>BRAND</span>
                <strong>Moksha Ayurveda Honey</strong>
              </div>

              <div className="contact-detail">
                <span>WEBSITE</span>
                <strong>mokshabusiness.com</strong>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) =>
                submitDemoForm(
                  e,
                  "Thank you! Your demo message has been received."
                )
              }
            >
              <label>Your name</label>
              <input required placeholder="Your name" />

              <label>Email address</label>
              <input
                required
                type="email"
                placeholder="Your email"
              />

              <label>Subject</label>
              <input required placeholder="What is this about?" />

              <label>Message</label>
              <textarea
                required
                rows="5"
                placeholder="Write your message here..."
              />

              <button type="submit">SEND MESSAGE ↗</button>
            </form>
          </section>

          {/* FOOTER */}
          <footer className="site-footer">
            <div className="logo">
              MOKSHA<span>®</span>
            </div>

            <p>Nature has a golden side.</p>

            <div className="footer-links">
              <a href="#story">Our Story</a>
              <a href="#collection">Shop Honey</a>
              <a href="#lab-reports">Lab Reports</a>
              <a href="#enquiry">Enquiry</a>
              <a href="#contact">Contact</a>
            </div>

            <span>© MOKSHA AYURVEDA HONEY</span>
          </footer>
        </>
      )}

      {/* CART PANEL */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🍯</span>
                <h3>Your cart is waiting</h3>
                <p>Discover your favourite golden goodness.</p>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigate("collection");
                  }}
                >
                  EXPLORE HONEY
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-jar">
                        <Jar name={item.jar} />
                      </div>

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>
                          ₹{item.price.toLocaleString("en-IN")} each
                        </p>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(item.id, -1)
                            }
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              changeQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-item"
                          onClick={() =>
                            setCart((c) =>
                              c.filter((p) => p.id !== item.id)
                            )
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <p>
                    Subtotal: ₹{total.toLocaleString("en-IN")}
                  </p>

                  <button onClick={openCheckout}>
                    PROCEED TO CHECKOUT ↗
                  </button>

                  <button onClick={() => setCartOpen(false)}>
                    CONTINUE SHOPPING
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="cart-toast">
          <span>✓</span> {toast}
        </div>
      )}
    </main>
  );
}

export default App;
