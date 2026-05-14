import { useState, useEffect, useRef } from "react";

const DELIVERY_CHARGE = 100;

const INITIAL_PRODUCTS = {
  Gifts: [
    { id: 1, name: "Handcrafted Wooden Music Box", price: 1299, available: true, description: "A beautifully crafted wooden music box with intricate carvings. Plays a soothing melody. Perfect for birthdays, anniversaries, or any special occasion. Made from premium sheesham wood by local artisans.", photos: ["🎁","🎶","🪵"], rating: 4.5, reviews: 34 },
    { id: 2, name: "Luxury Scented Candle Set", price: 799, available: true, description: "Set of 3 hand-poured soy wax candles in rose, jasmine, and sandalwood fragrances. 40+ hour burn time each. Comes in an elegant gift box with a ribbon.", photos: ["🕯️","🌹","🎀"], rating: 4.8, reviews: 52 },
    { id: 3, name: "Personalised Photo Frame", price: 649, available: false, description: "A gorgeous silver-finish photo frame that can hold one 5x7 photo. Customise with a name or short message engraved at the bottom. Great for weddings and graduations.", photos: ["🖼️","✨","💌"], rating: 4.3, reviews: 21 },
  ],
  Stationery: [
    { id: 4, name: "Leather Bound Journal", price: 549, available: true, description: "A premium A5 leather journal with 200 pages of acid-free paper. Ribbon bookmark, elastic closure, and an inner pocket. Ideal for daily writing, sketching, or planning.", photos: ["📓","✒️","🍂"], rating: 4.7, reviews: 66 },
    { id: 5, name: "Fountain Pen Gift Set", price: 1499, available: true, description: "Elegant gold-tipped fountain pen with two ink cartridges (black & blue) and a velvet-lined case. Smooth writing experience, perfect for professionals and collectors.", photos: ["🖊️","💼","📝"], rating: 4.6, reviews: 29 },
    { id: 6, name: "Washi Tape Collection", price: 349, available: true, description: "A set of 12 decorative washi tapes in floral, geometric, and seasonal patterns. Great for journaling, wrapping gifts, or scrapbooking. Each roll is 10m long.", photos: ["🎨","📦","🌸"], rating: 4.4, reviews: 18 },
  ],
  Swimming: [
    { id: 7, name: "Pro Silicone Swim Cap", price: 299, available: true, description: "Hydrodynamic silicone swim cap that fits most head sizes. Reduces drag, keeps hair dry, and is chlorine-resistant. Available in multiple colours. Durable and long-lasting.", photos: ["🏊","💦","⚡"], rating: 4.2, reviews: 41 },
    { id: 8, name: "Anti-Fog Swimming Goggles", price: 699, available: true, description: "UV-protected, anti-fog lenses with adjustable nose bridge and silicone seal. Suitable for pool and open water. Comes with a hard carry case.", photos: ["🥽","🌊","🏅"], rating: 4.5, reviews: 77 },
    { id: 9, name: "Waterproof Swim Bag", price: 899, available: false, description: "30-litre dry bag with roll-top closure. Keeps all gear completely dry. Includes a mesh inner pocket and padded shoulder strap. Great for beach and pool trips.", photos: ["🎒","💧","🏖️"], rating: 4.1, reviews: 13 },
  ],
  Jewellery: [
    { id: 10, name: "Sterling Silver Anklet", price: 1199, available: true, description: "Delicate 925 sterling silver anklet with tiny star charms. Adjustable length 22-25cm. Comes in a velvet pouch. Hypoallergenic and tarnish-resistant.", photos: ["✨","🌟","💎"], rating: 4.8, reviews: 59 },
    { id: 11, name: "Beaded Boho Bracelet Set", price: 449, available: true, description: "Set of 5 handmade bracelets using semi-precious stones: rose quartz, amethyst, tiger eye, lapis lazuli, and jade. Elastic band, one-size-fits-most.", photos: ["📿","🪨","🌿"], rating: 4.6, reviews: 38 },
    { id: 12, name: "Gold-Plated Stud Earrings", price: 799, available: true, description: "18K gold-plated floral stud earrings set with cubic zirconia. Push-back closure. Suitable for sensitive ears. Comes in a gift-ready box.", photos: ["💛","🌼","💍"], rating: 4.7, reviews: 44 },
  ],
};

const TABS = ["Gifts", "Stationery", "Swimming", "Jewellery"];

function StarRating({ rating }) {
  return (
    <span style={{ color: "#e67e22", fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "#888", marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

function ProductCard({ product, onAddToCart, onView }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  return (
    <div style={{
      background: "#fff", border: "1.5px solid #e8e0d0", borderRadius: 16, overflow: "hidden",
      boxShadow: "0 2px 12px rgba(60,40,10,0.07)", display: "flex", flexDirection: "column",
      transition: "transform 0.18s, box-shadow 0.18s", cursor: "pointer",
      opacity: product.available ? 1 : 0.6, position: "relative"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(60,40,10,0.13)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 12px rgba(60,40,10,0.07)"; }}
    >
      {!product.available && (
        <div style={{ position: "absolute", top: 14, right: 14, background: "#c0392b", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, zIndex: 2, letterSpacing: 1 }}>OUT OF STOCK</div>
      )}
      <div style={{ background: "#f8f3ea", height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, position: "relative" }}
        onClick={() => onView(product)}
      >
        {product.photos[photoIdx]}
        <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
          {product.photos.map((_, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); setPhotoIdx(i); }} style={{
              width: 8, height: 8, borderRadius: "50%", border: "none", cursor: "pointer",
              background: i === photoIdx ? "#8B5E3C" : "#d4c4a8", padding: 0
            }} />
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px 16px", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontWeight: 600, fontSize: 15, color: "#2c1a0e", lineHeight: 1.3 }}>{product.name}</div>
        <StarRating rating={product.rating} />
        <div style={{ fontSize: 12, color: "#888" }}>{product.reviews} reviews</div>
        <div style={{ fontSize: 13, color: "#6b5240", lineHeight: 1.5, flex: 1 }}>{product.description.slice(0, 80)}…</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#8B5E3C" }}>₹{product.price.toLocaleString()}</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => onView(product)} style={{ background: "#f3ede2", color: "#8B5E3C", border: "1.5px solid #d4b896", borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>Details</button>
            <button
              onClick={() => product.available && onAddToCart(product)}
              disabled={!product.available}
              style={{ background: product.available ? "#8B5E3C" : "#bbb", color: "#fff", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 13, cursor: product.available ? "pointer" : "not-allowed", fontWeight: 600 }}
            >Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 18, maxWidth: 600, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}
        onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onAddToCart }) {
  const [photoIdx, setPhotoIdx] = useState(0);
  return (
    <Modal onClose={onClose}>
      <div style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700, color: "#2c1a0e", maxWidth: "80%" }}>{product.name}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#888", padding: 4 }}>✕</button>
        </div>
        <div style={{ background: "#f8f3ea", borderRadius: 14, height: 220, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, marginBottom: 16 }}>
          {product.photos[photoIdx]}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 20 }}>
          {product.photos.map((p, i) => (
            <button key={i} onClick={() => setPhotoIdx(i)} style={{
              background: i === photoIdx ? "#8B5E3C" : "#f3ede2", border: "2px solid", borderColor: i === photoIdx ? "#8B5E3C" : "#d4b896",
              borderRadius: 10, padding: "10px 18px", fontSize: 28, cursor: "pointer", transition: "all 0.2s"
            }}>{p}</button>
          ))}
        </div>
        <div style={{ marginBottom: 14 }}><StarRating rating={product.rating} /><span style={{ color: "#888", fontSize: 13, marginLeft: 8 }}>({product.reviews} reviews)</span></div>
        <div style={{ fontSize: 14, color: "#5a3e2b", lineHeight: 1.7, marginBottom: 18 }}>{product.description}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#8B5E3C" }}>₹{product.price.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: "#888" }}>+ ₹{DELIVERY_CHARGE} delivery</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {!product.available && <div style={{ background: "#fee", color: "#c0392b", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 600 }}>Out of Stock</div>}
            {product.available && (
              <button onClick={() => { onAddToCart(product); onClose(); }} style={{ background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 15, cursor: "pointer", fontWeight: 700 }}>
                Add to Cart 🛒
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}

function CartSidebar({ cart, onClose, onRemove, onQtyChange, onCheckout }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + (cart.length > 0 ? DELIVERY_CHARGE : 0);
  return (
    <div style={{ position: "fixed", right: 0, top: 0, bottom: 0, width: 380, background: "#fff", boxShadow: "-4px 0 30px rgba(0,0,0,0.12)", zIndex: 900, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px 24px", borderBottom: "1.5px solid #e8e0d0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700, color: "#2c1a0e" }}>Your Cart 🛒</div>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>✕</button>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
        {cart.length === 0 && <div style={{ textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }}>Your cart is empty 🌿<br /><br />Add some wonderful items!</div>}
        {cart.map(item => (
          <div key={item.id} style={{ display: "flex", gap: 14, marginBottom: 18, paddingBottom: 18, borderBottom: "1px solid #f0e8db" }}>
            <div style={{ fontSize: 36, background: "#f8f3ea", borderRadius: 10, width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.photos[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#2c1a0e", marginBottom: 4 }}>{item.name}</div>
              <div style={{ fontSize: 14, color: "#8B5E3C", fontWeight: 700 }}>₹{item.price.toLocaleString()}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                <button onClick={() => onQtyChange(item.id, -1)} style={{ background: "#f3ede2", border: "1px solid #d4b896", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 16, fontWeight: 700, color: "#8B5E3C" }}>−</button>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{item.qty}</span>
                <button onClick={() => onQtyChange(item.id, 1)} style={{ background: "#f3ede2", border: "1px solid #d4b896", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 16, fontWeight: 700, color: "#8B5E3C" }}>+</button>
                <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", color: "#c0392b", fontSize: 13, cursor: "pointer", marginLeft: 6 }}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {cart.length > 0 && (
        <div style={{ padding: "16px 24px", borderTop: "1.5px solid #e8e0d0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#888", marginBottom: 6 }}>
            <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#888", marginBottom: 8 }}>
            <span>Delivery</span><span>₹{DELIVERY_CHARGE}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "#2c1a0e", marginBottom: 16, paddingTop: 8, borderTop: "1px solid #e8e0d0" }}>
            <span>Total</span><span>₹{total.toLocaleString()}</span>
          </div>
          <button onClick={onCheckout} style={{ width: "100%", background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Proceed to Checkout →
          </button>
        </div>
      )}
    </div>
  );
}

function LoginModal({ onClose, onLogin }) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [step, setStep] = useState("choose"); // choose | phone
  return (
    <Modal onClose={onClose}>
      <div style={{ padding: 32 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🌿</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 700, color: "#2c1a0e" }}>Welcome to Greenshire</div>
          <div style={{ color: "#888", fontSize: 14, marginTop: 4 }}>Sign in to continue shopping</div>
        </div>
        {step === "choose" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <button onClick={() => onLogin({ name: "Google User", email: "user@gmail.com", phone: "" })} style={{ background: "#fff", border: "1.5px solid #e0d8cc", borderRadius: 12, padding: "14px 20px", fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, fontWeight: 500, color: "#2c1a0e" }}>
              <span style={{ fontSize: 22 }}>🟥</span> Continue with Google
            </button>
            <button onClick={() => onLogin({ name: "Yahoo User", email: "user@yahoo.com", phone: "" })} style={{ background: "#fff", border: "1.5px solid #e0d8cc", borderRadius: 12, padding: "14px 20px", fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, fontWeight: 500, color: "#2c1a0e" }}>
              <span style={{ fontSize: 22 }}>🟣</span> Continue with Yahoo
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "4px 0" }}>
              <div style={{ flex: 1, height: 1, background: "#e0d8cc" }} />
              <span style={{ color: "#aaa", fontSize: 13 }}>or</span>
              <div style={{ flex: 1, height: 1, background: "#e0d8cc" }} />
            </div>
            <button onClick={() => setStep("phone")} style={{ background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 12, padding: "14px 20px", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
              📱 Sign in with Phone Number
            </button>
          </div>
        )}
        {step === "phone" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your Name" style={{ border: "1.5px solid #d4b896", borderRadius: 10, padding: "12px 16px", fontSize: 15, outline: "none" }} />
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" style={{ border: "1.5px solid #d4b896", borderRadius: 10, padding: "12px 16px", fontSize: 15, outline: "none" }} />
            <button onClick={() => onLogin({ name: name || "User", email: "", phone })} style={{ background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
              Get OTP & Sign In
            </button>
            <button onClick={() => setStep("choose")} style={{ background: "none", border: "none", color: "#8B5E3C", cursor: "pointer", fontSize: 14 }}>← Back</button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function CheckoutModal({ cart, user, onClose, onConfirm }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + DELIVERY_CHARGE;
  const [address, setAddress] = useState("");
  const [upiRef, setUpiRef] = useState("");
  const [step, setStep] = useState("details"); // details | payment | done
  return (
    <Modal onClose={onClose}>
      <div style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700, color: "#2c1a0e" }}>
            {step === "details" ? "Delivery Details" : step === "payment" ? "Payment via UPI" : "Order Confirmed! 🎉"}
          </div>
          {step !== "done" && <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>✕</button>}
        </div>

        {step === "details" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "#f8f3ea", borderRadius: 12, padding: 16 }}>
              {cart.map(i => (
                <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#5a3e2b", marginBottom: 6 }}>
                  <span>{i.name} × {i.qty}</span>
                  <span style={{ fontWeight: 600 }}>₹{(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #e0d4c0", paddingTop: 10, marginTop: 6, display: "flex", justifyContent: "space-between", fontSize: 14, color: "#888" }}>
                <span>Delivery</span><span>₹{DELIVERY_CHARGE}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "#2c1a0e", marginTop: 8 }}>
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your full delivery address..." rows={3} style={{ border: "1.5px solid #d4b896", borderRadius: 10, padding: "12px 16px", fontSize: 14, resize: "none", outline: "none" }} />
            <button onClick={() => setStep("payment")} disabled={!address.trim()} style={{ background: address.trim() ? "#8B5E3C" : "#bbb", color: "#fff", border: "none", borderRadius: 12, padding: 14, fontSize: 15, cursor: address.trim() ? "pointer" : "not-allowed", fontWeight: 700 }}>
              Continue to Payment →
            </button>
          </div>
        )}

        {step === "payment" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <div style={{ fontSize: 15, color: "#5a3e2b", fontWeight: 600 }}>Scan to pay ₹{total.toLocaleString()}</div>
            <div style={{ background: "#f8f3ea", border: "2px dashed #d4b896", borderRadius: 16, padding: "30px 40px", textAlign: "center" }}>
              <div style={{ fontSize: 80 }}>📱</div>
              <div style={{ fontSize: 13, color: "#8B5E3C", fontWeight: 600, marginTop: 8 }}>UPI QR Code</div>
              <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>Your UPI QR code will be<br />displayed here once added</div>
            </div>
            <div style={{ fontSize: 13, color: "#888", textAlign: "center" }}>After payment, enter your UPI transaction reference</div>
            <input value={upiRef} onChange={e => setUpiRef(e.target.value)} placeholder="UPI Transaction ID / Reference" style={{ border: "1.5px solid #d4b896", borderRadius: 10, padding: "11px 16px", fontSize: 14, outline: "none", width: "100%", boxSizing: "border-box" }} />
            <button onClick={() => { setStep("done"); onConfirm && onConfirm(); }} disabled={!upiRef.trim()} style={{ width: "100%", background: upiRef.trim() ? "#27ae60" : "#bbb", color: "#fff", border: "none", borderRadius: 12, padding: 14, fontSize: 15, cursor: upiRef.trim() ? "pointer" : "not-allowed", fontWeight: 700 }}>
              ✓ Confirm Payment
            </button>
            <button onClick={() => setStep("details")} style={{ background: "none", border: "none", color: "#8B5E3C", cursor: "pointer", fontSize: 14 }}>← Back</button>
          </div>
        )}

        {step === "done" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 70, marginBottom: 16 }}>🎉</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#27ae60", marginBottom: 10 }}>Order Placed Successfully!</div>
            <div style={{ fontSize: 14, color: "#5a3e2b", lineHeight: 1.7, marginBottom: 20 }}>
              Thank you, <strong>{user?.name}</strong>!<br />
              A confirmation has been sent to your email and phone.<br />
              We'll send delivery updates as your order ships. 📦
            </div>
            <div style={{ background: "#f0faf5", border: "1.5px solid #a8d5ba", borderRadius: 12, padding: "14px 20px", fontSize: 14, color: "#1e7e4a", marginBottom: 20 }}>
              📧 Confirmation email sent<br />
              📱 SMS notification sent<br />
              📦 Delivery in 3–7 business days
            </div>
            <button onClick={onClose} style={{ background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 12, padding: "12px 28px", fontSize: 15, cursor: "pointer", fontWeight: 700 }}>
              Continue Shopping 🌿
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function AddProductModal({ tab, onClose, onAdd }) {
  const [name, setName] = useState(""); const [price, setPrice] = useState(""); const [desc, setDesc] = useState("");
  const [emoji1, setEmoji1] = useState("🎁"); const [emoji2, setEmoji2] = useState("✨"); const [emoji3, setEmoji3] = useState("💫");
  const valid = name.trim() && price && desc.trim();
  return (
    <Modal onClose={onClose}>
      <div style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700, color: "#2c1a0e" }}>Add Product to {tab}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#5a3e2b", marginBottom: 5 }}>Product Name *</div>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Handmade Ceramic Mug" style={{ width: "100%", boxSizing: "border-box", border: "1.5px solid #d4b896", borderRadius: 10, padding: "11px 14px", fontSize: 14, outline: "none" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#5a3e2b", marginBottom: 5 }}>Price (₹) *</div>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 599" style={{ width: "100%", boxSizing: "border-box", border: "1.5px solid #d4b896", borderRadius: 10, padding: "11px 14px", fontSize: 14, outline: "none" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#5a3e2b", marginBottom: 5 }}>Description *</div>
            <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} placeholder="Describe your product..." style={{ width: "100%", boxSizing: "border-box", border: "1.5px solid #d4b896", borderRadius: 10, padding: "11px 14px", fontSize: 14, resize: "none", outline: "none" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#5a3e2b", marginBottom: 8 }}>Product Photos (3 emoji/icons)</div>
            <div style={{ display: "flex", gap: 10 }}>
              {[[emoji1,setEmoji1],[emoji2,setEmoji2],[emoji3,setEmoji3]].map(([val,set],i) => (
                <input key={i} value={val} onChange={e => set(e.target.value)} maxLength={4} style={{ flex: 1, border: "1.5px solid #d4b896", borderRadius: 10, padding: "11px 8px", fontSize: 26, textAlign: "center", outline: "none" }} />
              ))}
            </div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 5 }}>Enter one emoji per field as a photo placeholder</div>
          </div>
          <button onClick={() => { if(valid) { onAdd({ id: Date.now(), name, price: parseInt(price), description: desc, photos: [emoji1,emoji2,emoji3], available: true, rating: 5.0, reviews: 0 }); onClose(); }}} disabled={!valid} style={{ background: valid ? "#8B5E3C" : "#bbb", color: "#fff", border: "none", borderRadius: 12, padding: 14, fontSize: 15, cursor: valid ? "pointer" : "not-allowed", fontWeight: 700, marginTop: 4 }}>
            Add Product ✓
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default function GreenShireApp() {
  const [activeTab, setActiveTab] = useState("Gifts");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [toast, setToast] = useState(null);
  const [searchTab, setSearchTab] = useState(null); // which tab search result is from

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart 🛒`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const changeQty = (id, d) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));

  const handleLogin = (userData) => { setUser(userData); setShowLogin(false); showToast(`Welcome, ${userData.name}! 🌿`); };

  const addProduct = (tab, product) => {
    setProducts(prev => ({ ...prev, [tab]: [...prev[tab], product] }));
    showToast(`Product added to ${tab}! ✓`);
  };

  // Search across all tabs
  const allSearchResults = search.trim() ? TABS.flatMap(tab => products[tab].filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())).map(p => ({ ...p, _tab: tab }))) : [];

  const displayedProducts = search.trim() ? allSearchResults : products[activeTab];
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, sans-serif", minHeight: "100vh", background: "#faf6ef", color: "#2c1a0e" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#27ae60" : "#c0392b", color: "#fff", padding: "12px 24px", borderRadius: 30, fontSize: 14, fontWeight: 600, zIndex: 2000, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", whiteSpace: "nowrap" }}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <header style={{ background: "#2c1a0e", color: "#f5ede0", padding: "0 24px", position: "sticky", top: 0, zIndex: 800, boxShadow: "0 2px 16px rgba(44,26,14,0.25)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "0 0 auto" }}>
              <span style={{ fontSize: 28 }}>🌿</span>
              <div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700, letterSpacing: 0.5 }}>Greenshire</div>
                <div style={{ fontSize: 10, color: "#c4a882", letterSpacing: 2, textTransform: "uppercase" }}>Gifts Junction</div>
              </div>
            </div>
            {/* Search */}
            <div style={{ flex: 1, position: "relative" }}>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search all products…"
                style={{ width: "100%", boxSizing: "border-box", background: "#f5ede0", border: "none", borderRadius: 24, padding: "10px 18px 10px 42px", fontSize: 14, color: "#2c1a0e", outline: "none" }}
              />
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
              {search && <button onClick={() => setSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#888", fontSize: 16 }}>✕</button>}
            </div>
            {/* Right actions */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "0 0 auto" }}>
              {user ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#8B5E3C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700 }}>{user.name[0]}</div>
                  <span style={{ fontSize: 14, color: "#f5ede0" }}>{user.name.split(" ")[0]}</span>
                </div>
              ) : (
                <button onClick={() => setShowLogin(true)} style={{ background: "#8B5E3C", color: "#f5ede0", border: "none", borderRadius: 20, padding: "8px 18px", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Sign In</button>
              )}
              <button onClick={() => { if (!user) { setShowLogin(true); return; } setShowCart(true); }} style={{ background: "none", border: "1.5px solid #8B5E3C", borderRadius: 20, padding: "7px 16px", fontSize: 13, cursor: "pointer", color: "#f5ede0", display: "flex", alignItems: "center", gap: 6 }}>
                🛒 Cart {cartCount > 0 && <span style={{ background: "#e67e22", borderRadius: "50%", width: 20, height: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{cartCount}</span>}
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, paddingBottom: 0 }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => { setActiveTab(tab); setSearch(""); }} style={{
                background: activeTab === tab && !search ? "#8B5E3C" : "none",
                color: activeTab === tab && !search ? "#fff" : "#c4a882",
                border: "none", borderRadius: "10px 10px 0 0", padding: "9px 20px", fontSize: 14, cursor: "pointer", fontWeight: activeTab === tab ? 700 : 400,
                transition: "all 0.2s"
              }}>{tab}</button>
            ))}
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px" }}>
        {/* Banner */}
        {!search && (
          <div style={{ background: "linear-gradient(135deg, #8B5E3C 0%, #5a3621 100%)", borderRadius: 18, padding: "32px 40px", marginBottom: 32, color: "#f5ede0", display: "flex", alignItems: "center", justifyContent: "space-between", overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", right: -30, top: -30, fontSize: 160, opacity: 0.08 }}>🌿</div>
            <div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Gifts with heart. <br />Crafted with care.</div>
              <div style={{ fontSize: 15, color: "#d4b896" }}>Free shipping on orders above ₹2000 · Delivery in 3–7 days</div>
            </div>
            <div style={{ fontSize: 70 }}>🎁</div>
          </div>
        )}

        {/* Search results header */}
        {search && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, color: "#5a3e2b" }}>
              {allSearchResults.length > 0 ? <><strong>{allSearchResults.length}</strong> result{allSearchResults.length !== 1 ? "s" : ""} for "<strong>{search}</strong>"</> : <>No results for "<strong>{search}</strong>"</>}
            </div>
          </div>
        )}

        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 22, color: "#2c1a0e" }}>
              {search ? "Search Results" : activeTab}
            </h2>
            {!search && <div style={{ fontSize: 13, color: "#a08060", marginTop: 3 }}>{products[activeTab].length} products</div>}
          </div>
          {!search && user && (
            <button onClick={() => setShowAddProduct(true)} style={{ background: "#8B5E3C", color: "#fff", border: "none", borderRadius: 10, padding: "9px 18px", fontSize: 14, cursor: "pointer", fontWeight: 600 }}>
              + Add Product
            </button>
          )}
        </div>

        {/* Products grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 22 }}>
          {(search ? allSearchResults : products[activeTab]).map(product => (
            <div key={product.id}>
              {search && <div style={{ fontSize: 12, color: "#8B5E3C", fontWeight: 600, marginBottom: 6, paddingLeft: 2 }}>in {product._tab}</div>}
              <ProductCard product={product} onAddToCart={addToCart} onView={setViewProduct} />
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div style={{ marginTop: 60, borderTop: "1.5px solid #e8e0d0", paddingTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
          {[
            { icon: "🚚", title: "Delivery", text: "₹100 flat delivery charge · 3–7 business days" },
            { icon: "💳", title: "Payment", text: "UPI only · Secure & instant" },
            { icon: "📦", title: "Tracking", text: "SMS & email updates at every step" },
            { icon: "🔄", title: "Stock", text: "Real-time availability shown on all products" },
          ].map(f => (
            <div key={f.title} style={{ display: "flex", gap: 14 }}>
              <span style={{ fontSize: 28, flexShrink: 0 }}>{f.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: "#2c1a0e" }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "#888", lineHeight: 1.5 }}>{f.text}</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modals */}
      {viewProduct && <ProductModal product={viewProduct} onClose={() => setViewProduct(null)} onAddToCart={addToCart} />}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLogin} />}
      {showCheckout && <CheckoutModal cart={cart} user={user} onClose={() => { setShowCheckout(false); setCart([]); }} onConfirm={() => {}} />}
      {showAddProduct && <AddProductModal tab={activeTab} onClose={() => setShowAddProduct(false)} onAdd={(p) => addProduct(activeTab, p)} />}

      {/* Cart sidebar */}
      {showCart && (
        <>
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 850 }} onClick={() => setShowCart(false)} />
          <CartSidebar cart={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} onQtyChange={changeQty}
            onCheckout={() => { setShowCart(false); setShowCheckout(true); }} />
        </>
      )}
    </div>
  );
}
