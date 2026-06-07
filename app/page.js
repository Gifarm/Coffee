import React, { useState, useEffect, useMemo } from "react";
import {
  Coffee,
  ShoppingBag,
  Search,
  Menu,
  X,
  Star,
  ChevronRight,
  ArrowRight,
  Heart,
  Maximize2,
  Sliders,
  MapPin,
  Clock,
  Phone,
  Check,
  Send,
  Plus,
  Minus,
  MessageSquare,
  Sparkles,
  Award,
  Globe,
} from "lucide-react";

// === DUMMY DATA ===
const COFFEE_PRODUCTS = [
  {
    id: "c1",
    name: "Velvet Espresso Blend",
    category: "Espresso",
    origin: "Kintamani, Bali",
    roast: "Medium Dark",
    price: 4.5,
    rating: 4.9,
    reviews: 124,
    description:
      "Espresso premium dengan cita rasa cokelat gelap yang kaya, sentuhan karamel manis, dan aroma jeruk Bali yang segar di akhir.",
    image:
      "https://images.unsplash.com/photo-151097252790b-af4f42df8e40?auto=format&fit=crop&q=80&w=600",
    tags: ["Best Seller", "Signature"],
    notes: ["Chocolate", "Citrus", "Caramel"],
  },
  {
    id: "c2",
    name: "Amethyst Cold Brew",
    category: "Cold Brew",
    origin: "Gayo, Aceh",
    roast: "Medium",
    price: 5.2,
    rating: 4.8,
    reviews: 98,
    description:
      "Kopi seduh dingin selama 18 jam menghasilkan rasa yang sangat lembut, tingkat keasaman rendah, dengan aroma bunga melati yang manis.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600",
    tags: ["Refreshing", "Cold"],
    notes: ["Floral", "Jasmine", "Brown Sugar"],
  },
  {
    id: "c3",
    name: "Golden Crema Latte",
    category: "Milk Coffee",
    origin: "Mandheling, Sumatra",
    roast: "Medium",
    price: 4.8,
    rating: 5.0,
    reviews: 215,
    description:
      "Susu oat premium dipadukan dengan double shot espresso Mandheling, menghasilkan tekstur selembut sutra dengan rasa kacang panggang.",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600",
    tags: ["Creamy", "Nutty"],
    notes: ["Almond", "Vanilla", "Oat"],
  },
  {
    id: "c4",
    name: "Crimson Rose Pour Over",
    category: "Manual Brew",
    origin: "Preanger, Jawa Barat",
    roast: "Light Medium",
    price: 5.5,
    rating: 4.7,
    reviews: 76,
    description:
      "Diseduh secara manual dengan metode V60. Menonjolkan keasaman buah beri merah segar, aroma mawar, dan rasa manis madu alami.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600",
    tags: ["Limited Edition", "Floral"],
    notes: ["Red Berries", "Rose Water", "Honey"],
  },
  {
    id: "c5",
    name: "Spiced Pistachio Cortado",
    category: "Specialty",
    origin: "Toraja, Sulawesi",
    roast: "Medium Dark",
    price: 4.9,
    rating: 4.9,
    reviews: 84,
    description:
      "Kopi seimbang dengan rasio 1:1 espresso hangat dan susu pistachio kental yang diberi taburan rempah cardamom organik di atasnya.",
    image:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600",
    tags: ["Warm", "Unique"],
    notes: ["Pistachio", "Cardamom", "Cream"],
  },
  {
    id: "c6",
    name: "Ethereal Matcha Espresso",
    category: "Specialty",
    origin: "Uji, Kyoto x Bali",
    roast: "Light",
    price: 5.8,
    rating: 4.6,
    reviews: 110,
    description:
      "Perpaduan gradasi menawan antara Matcha murni grade seremonial Kyoto dan espresso Kintamani di atas susu almond dingin.",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=600",
    tags: ["Fusion", "Visual Art"],
    notes: ["Matcha Umami", "Espresso", "Almond Milk"],
  },
];

const REVIEWS = [
  {
    id: "r1",
    name: "Helena Vance",
    role: "Creative Director, London",
    rating: 5,
    text: 'Cita rasa kopi yang luar biasa. Desain tempat dan kemasannya sangat minimalis. "Crimson Rose" mereka adalah pour-over terbaik yang pernah saya rasakan secara global.',
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "r2",
    name: "Marcus Chen",
    role: "Tech Founder, Singapore",
    rating: 5,
    text: "Sistem pemesanan yang super lancar dan layanan bintang lima. Kopinya selalu konsisten. Campuran Velvet Espresso mereka wajib dimiliki untuk memulai produktivitas pagi.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "r3",
    name: "Sophia Lindqvist",
    role: "Architect, Stockholm",
    rating: 5,
    text: 'Saya sangat menyukai filosofi berkelanjutan mereka. Desain interior yang menenangkan dipadukan dengan secangkir kopi "Golden Crema Latte" yang sempurna.',
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  },
];

export default function App() {
  // === STATE MANAGEMENT ===
  const [activeTab, setActiveTab] = useState("home");
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Customization State for Modal
  const [custSize, setCustSize] = useState("Medium");
  const [custMilk, setCustMilk] = useState("Standard");
  const [custSweet, setCustSweet] = useState("Normal");
  const [custQuantity, setCustQuantity] = useState(1);

  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Scroll effect for Navbar styling
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return COFFEE_PRODUCTS.filter((product) => {
      const matchesCategory =
        filterCategory === "All" || product.category === filterCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.notes.some((n) =>
          n.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  // Categories list derived from products
  const categories = [
    "All",
    "Espresso",
    "Cold Brew",
    "Milk Coffee",
    "Manual Brew",
    "Specialty",
  ];

  // Toggle Favorite
  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Add Custom Product to Cart
  const handleAddToCart = () => {
    if (!selectedProduct) return;

    // Calculate custom adjustments
    let priceAdjust = 0;
    if (custSize === "Large") priceAdjust += 0.8;
    if (custSize === "Small") priceAdjust -= 0.4;
    if (custMilk === "Oat" || custMilk === "Pistachio") priceAdjust += 0.6;

    const finalPrice = selectedProduct.price + priceAdjust;

    const cartItemId = `${selectedProduct.id}-${custSize}-${custMilk}-${custSweet}`;

    const existingIndex = cart.findIndex((item) => item.cartId === cartItemId);

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += custQuantity;
      setCart(updatedCart);
    } else {
      const newCartItem = {
        cartId: cartItemId,
        product: selectedProduct,
        size: custSize,
        milk: custMilk,
        sweet: custSweet,
        price: finalPrice,
        quantity: custQuantity,
      };
      setCart([...cart, newCartItem]);
    }

    // Close modal, open cart as notification
    setSelectedProduct(null);
    setIsCartOpen(true);
    // Reset temporary states
    setCustSize("Medium");
    setCustMilk("Standard");
    setCustSweet("Normal");
    setCustQuantity(1);
  };

  // Update Cart Quantity
  const updateCartQuantity = (cartId, delta) => {
    const updated = cart
      .map((item) => {
        if (item.cartId === cartId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean);
    setCart(updated);
  };

  // Cart Totals
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const taxRate = 0.1; // 10%
  const totalTax = cartSubtotal * taxRate;
  const grandTotal = cartSubtotal + totalTax;

  // Contact Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    }, 4000);
  };

  // Helper for direct page redirection using State
  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2520] font-sans antialiased selection:bg-[#E6DFD5] selection:text-[#534337]">
      {/* ================= HEADER & NAVIGATION ================= */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#FDFBF7]/85 backdrop-blur-xl border-b border-[#2C2520]/5 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => navigateTo("home")}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#534337] to-[#8C7662] flex items-center justify-center text-white shadow-md">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#2C2520] block font-serif">
                AURA
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#8C7662] -mt-1 block font-semibold">
                Roastery & Lab
              </span>
            </div>
          </div>

          {/* Desktop Navigation - Custom Non-Pasaran Active Tab Indicator */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#F4EFEA]/50 p-1 rounded-full border border-[#2C2520]/5 backdrop-blur-md">
            {[
              { id: "home", label: "Home" },
              { id: "menu", label: "Menu Roastery" },
              { id: "about", label: "Our Story" },
              { id: "contact", label: "Contact Us" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 relative ${
                    isActive
                      ? "text-white"
                      : "text-[#534337]/75 hover:text-[#2C2520] hover:bg-[#E6DFD5]/35"
                  }`}
                >
                  {/* Active Slide Background */}
                  {isActive && (
                    <span className="absolute inset-0 bg-[#534337] rounded-full -z-10 shadow-sm" />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Search Trigger */}
            <div className="relative hidden lg:block w-48">
              <input
                type="text"
                placeholder="Cari kopi..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== "menu") setActiveTab("menu");
                }}
                className="w-full bg-[#F4EFEA]/60 focus:bg-[#F4EFEA] text-xs px-3 py-2 pl-9 rounded-full border border-transparent focus:border-[#8C7662]/35 focus:outline-none transition-all duration-300 placeholder-[#8C7662]/60"
              />
              <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-[#8C7662]" />
            </div>

            {/* Favorite Indicator Badge */}
            <button
              onClick={() => navigateTo("menu")}
              className="p-2.5 rounded-full bg-[#F4EFEA]/75 hover:bg-[#E6DFD5] text-[#534337] hover:text-[#2C2520] transition-colors relative"
              title="Favorit Saya"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-700 text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-pulse">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 px-4 rounded-full bg-[#534337] hover:bg-[#3D3027] text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span className="text-xs font-semibold tracking-wider uppercase hidden sm:inline">
                Bag
              </span>
              {cart.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-100 text-[#534337] text-[10px] font-bold flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Bottom Nav for Mobile Screens (Highly Premium App-like UX) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-[#534337]/90 backdrop-blur-xl py-3 px-6 rounded-full shadow-2xl z-40 border border-white/10 flex justify-between items-center">
        {[
          { id: "home", label: "Home", icon: Coffee },
          { id: "menu", label: "Menu", icon: Sliders },
          { id: "about", label: "About", icon: Award },
          { id: "contact", label: "Contact", icon: MessageSquare },
        ].map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id)}
              className="flex flex-col items-center gap-1 relative"
            >
              <div
                className={`p-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#FDFBF7] text-[#534337] scale-110"
                    : "text-white/70"
                }`}
              >
                <IconComponent className="w-4.5 h-4.5" />
              </div>
              <span
                className={`text-[8.5px] uppercase tracking-wider ${
                  isActive ? "text-white font-bold" : "text-white/50"
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute -top-2 w-1 h-1 bg-white rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* ================= PAGE CONTAINER ================= */}
      <main className="pt-24 pb-20 md:pb-0">
        {/* ================= PAGE: HOME ================= */}
        {activeTab === "home" && (
          <section className="relative overflow-hidden">
            {/* Background Soft Linear Gradients & Esthetic Blur Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#E6DFD5] to-[#F4EFEA] blur-[120px] -z-10 opacity-60" />
            <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#F4EFEA] to-[#8C7662]/10 blur-[150px] -z-10 opacity-40" />

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 md:pt-16 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column Text */}
              <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-[#F4EFEA] px-4 py-1.5 rounded-full border border-[#2C2520]/5 animate-fade-in">
                  <Sparkles className="w-3.5 h-3.5 text-[#8C7662]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8C7662]">
                    Crafting sensory experiences
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2520] tracking-tight leading-[1.1]">
                  Where Aesthetic <br />
                  <span className="italic font-normal text-[#8C7662] relative">
                    Meets Flawless
                    <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#E6DFD5]/50 -z-10" />
                  </span>{" "}
                  <br />
                  Coffee Brewing.
                </h1>

                <p className="text-[#534337]/80 text-sm md:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
                  AURA menghadirkan simfoni rasa kopi murni dari dataran tinggi
                  vulkanis terbaik nusantara. Dipanggang secara presisi melalui
                  lab kurasi berskala internasional untuk para penikmat rasa
                  sejati.
                </p>

                {/* Hero Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button
                    onClick={() => navigateTo("menu")}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#534337] hover:bg-[#3D3027] text-white text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2.5"
                  >
                    Explore Our Coffee <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateTo("about")}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-[#F4EFEA] text-[#534337] text-xs font-bold tracking-widest uppercase transition-all duration-300 border border-[#2C2520]/10 flex items-center justify-center gap-2"
                  >
                    Learn Our Story
                  </button>
                </div>

                {/* Micro Stats */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#2C2520]/5 max-w-md mx-auto lg:mx-0">
                  <div>
                    <span className="block text-2xl md:text-3xl font-serif text-[#2C2520] font-bold">
                      100%
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                      Single Origin
                    </span>
                  </div>
                  <div>
                    <span className="block text-2xl md:text-3xl font-serif text-[#2C2520] font-bold">
                      4.9★
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                      Global Rating
                    </span>
                  </div>
                  <div>
                    <span className="block text-2xl md:text-3xl font-serif text-[#2C2520] font-bold">
                      18h
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                      Slow Extraction
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column Interactive Coffee Hero Showcase */}
              <div className="lg:col-span-6 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Outer circle layout */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#E6DFD5] to-transparent rounded-full aspect-square blur-2xl opacity-70 -z-10 scale-95" />

                  {/* Master Image Frame with Premium Shadow */}
                  <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-neutral-200 transition-all duration-500 hover:scale-[1.02]">
                    <img
                      src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
                      alt="Secangkir Kopi Espresso Estetik"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating Micro-Card 1: Signature Blend Badge */}
                  <div className="absolute top-10 -left-6 bg-white/85 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#2C2520]/5 flex items-center gap-3 animate-bounce-slow max-w-xs">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                      <Star className="w-5 h-5 fill-amber-700 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2520]">
                        Velvet Cappuccino
                      </h4>
                      <p className="text-[10px] text-[#8C7662]">
                        Award Winning Brew 2025
                      </p>
                    </div>
                  </div>

                  {/* Floating Micro-Card 2: Location Origin Map */}
                  <div className="absolute bottom-12 -right-6 bg-[#534337]/95 backdrop-blur-md p-4 rounded-2xl shadow-xl text-white flex items-center gap-3.5 max-w-xs">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-amber-200" />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-white/60">
                        Sourced Globally
                      </p>
                      <h4 className="text-xs font-bold text-white">
                        Curated Java-Bali Gayo
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Promo Strip */}
            <div className="bg-[#534337] py-6 text-white overflow-hidden whitespace-nowrap border-y border-white/5">
              <div className="inline-block animate-marquee text-xs font-bold tracking-[0.3em] uppercase space-x-12">
                <span>✦ PREMIUM SINGLE ORIGINS SOURCED RESPONSIBLY</span>
                <span>✦ ROASTED FRESH WEEKLY IN OUR LAB</span>
                <span>✦ SHIPPED DIRECTLY TO YOUR DOORSTEP</span>
                <span>✦ EXPERIENCE PURE AROMATIC LUXURY</span>
                <span>✦ SOURCED DIRECTLY FROM ARTISANAL FARMERS</span>
              </div>
            </div>

            {/* Feature Highlights Section */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                  Uncompromising Quality
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-[#2C2520]">
                  Seni Penyajian Kopi Kelas Dunia
                </h2>
                <div className="w-16 h-1 bg-[#8C7662] mx-auto mt-4 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Highlight 1 */}
                <div className="bg-[#F4EFEA]/40 p-8 rounded-3xl border border-[#2C2520]/5 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#534337] mb-6">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold mb-3 text-[#2C2520]">
                    Presisi Sains & Seni
                  </h3>
                  <p className="text-xs text-[#534337]/75 leading-relaxed font-light">
                    Setiap biji kopi dipilah dengan parameter optik canggih dan
                    disangrai menggunakan kurva temperatur khusus guna melepas
                    kompleksitas rasa alaminya.
                  </p>
                </div>

                {/* Highlight 2 */}
                <div className="bg-[#F4EFEA]/40 p-8 rounded-3xl border border-[#2C2520]/5 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#534337] mb-6">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold mb-3 text-[#2C2520]">
                    Fair Trade & Etis
                  </h3>
                  <p className="text-xs text-[#534337]/75 leading-relaxed font-light">
                    Kemitraan langsung kami menjamin peningkatan kesejahteraan
                    petani kopi lokal di pelosok Nusantara dengan sistem bagi
                    hasil yang adil dan transparan.
                  </p>
                </div>

                {/* Highlight 3 */}
                <div className="bg-[#F4EFEA]/40 p-8 rounded-3xl border border-[#2C2520]/5 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#534337] mb-6">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold mb-3 text-[#2C2520]">
                    Kemasan Bio-Degradable
                  </h3>
                  <p className="text-xs text-[#534337]/75 leading-relaxed font-light">
                    Menggunakan kantong kopi ramah lingkungan bersertifikasi
                    kompos, lengkap dengan katup pengaman satu arah menjaga
                    kesegaran rasa hingga ke tangan Anda.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Menu Preview Block */}
            <div className="bg-[#F4EFEA]/30 py-20 border-t border-[#2C2520]/5">
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                      Curated Signature
                    </span>
                    <h2 className="text-3xl font-serif text-[#2C2520]">
                      Favorit Bulan Ini
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo("menu")}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#534337] hover:text-[#2C2520] group transition-colors"
                  >
                    Lihat Semua Menu{" "}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {COFFEE_PRODUCTS.slice(0, 3).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className="group bg-white rounded-[2rem] overflow-hidden border border-[#2C2520]/5 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                    >
                      {/* Image container */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Overlay with details */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-bold text-[#2C2520]">
                          ${product.price.toFixed(2)}
                        </div>
                        <div className="absolute bottom-4 left-4 flex gap-1">
                          {product.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="bg-[#534337]/80 backdrop-blur-sm text-white text-[8.5px] font-bold uppercase tracking-wider px-2 py-1 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                              {product.category}
                            </span>
                            <h3 className="text-base font-serif font-bold text-[#2C2520] mt-0.5">
                              {product.name}
                            </h3>
                          </div>
                          <button
                            onClick={(e) => toggleFavorite(product.id, e)}
                            className="p-1.5 rounded-full text-[#8C7662] hover:bg-neutral-100"
                          >
                            <Heart
                              className={`w-4.5 h-4.5 ${favorites.includes(product.id) ? "fill-[#8C7662]" : ""}`}
                            />
                          </button>
                        </div>

                        <p className="text-xs text-[#534337]/75 line-clamp-2 leading-relaxed font-light">
                          {product.description}
                        </p>

                        <div className="pt-4 border-t border-[#2C2520]/5 flex justify-between items-center text-xs">
                          <span className="text-[10px] uppercase tracking-wider text-[#8C7662]/80">
                            Origin:{" "}
                            <strong className="text-[#534337]">
                              {product.origin}
                            </strong>
                          </span>
                          <span className="flex items-center gap-1 font-bold text-[#2C2520]">
                            {product.rating}{" "}
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                  Client Reviews
                </span>
                <h2 className="text-3xl font-serif text-[#2C2520]">
                  Apa Kata Pecinta Kopi Global
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white p-8 rounded-3xl border border-[#2C2520]/5 shadow-sm relative space-y-6"
                  >
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs text-[#534337]/80 leading-relaxed italic font-light">
                      {review.text}
                    </p>
                    <div className="flex items-center gap-3.5 pt-4 border-t border-[#2C2520]/5">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-[#2C2520]">
                          {review.name}
                        </h4>
                        <p className="text-[10px] text-[#8C7662]">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= PAGE: MENU ROASTERY ================= */}
        {activeTab === "menu" && (
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative">
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[120px] -z-10" />

            {/* Header Menu */}
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                The Laboratory Curations
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-[#2C2520]">
                Roastery Catalog
              </h1>
              <p className="text-xs text-[#534337]/75 font-light">
                Pilih mahakarya kopi Anda. Semua produk dikemas eksklusif dengan
                sertifikat kualitas pengolahan.
              </p>
            </div>

            {/* Live Search and Dynamic Category Filters */}
            <div className="space-y-6 mb-12">
              <div className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari rasa (cokelat, floral, gayo, dll)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#F4EFEA]/60 focus:bg-white text-xs px-5 py-3.5 pl-12 rounded-full border border-neutral-200 focus:border-[#8C7662] focus:outline-none transition-all duration-300 shadow-sm"
                  />
                  <Search className="absolute left-4.5 top-4 w-4.5 h-4.5 text-[#8C7662]" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-3.5 p-1 text-[#8C7662] hover:bg-neutral-100 rounded-full"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Advanced Horizontal Category Scrolling (Mobile Optimized) */}
              <div className="flex justify-center overflow-x-auto no-scrollbar py-2 -mx-6 px-6">
                <div className="flex gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilterCategory(cat)}
                      className={`px-5 py-2.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                        filterCategory === cat
                          ? "bg-[#534337] text-white shadow-md"
                          : "bg-[#F4EFEA]/60 hover:bg-[#E6DFD5]/40 text-[#534337]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className="group bg-white rounded-[2rem] overflow-hidden border border-[#2C2520]/5 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Aspect ratio container with overlay elements */}
                      <div className="relative aspect-[16/11] overflow-hidden bg-neutral-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-bold text-[#2C2520]">
                          ${product.price.toFixed(2)}
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className="bg-[#534337] text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg">
                            {product.roast} Roast
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9.5px] uppercase tracking-wider text-[#8C7662] font-semibold">
                              {product.category}
                            </span>
                            <h3 className="text-lg font-serif font-bold text-[#2C2520] mt-0.5">
                              {product.name}
                            </h3>
                          </div>
                          <button
                            onClick={(e) => toggleFavorite(product.id, e)}
                            className="p-1.5 rounded-full text-[#8C7662] hover:bg-neutral-100 transition-colors"
                          >
                            <Heart
                              className={`w-4.5 h-4.5 ${favorites.includes(product.id) ? "fill-[#8C7662]" : ""}`}
                            />
                          </button>
                        </div>

                        {/* Flavors Tag Notes */}
                        <div className="flex flex-wrap gap-1.5">
                          {product.notes.map((note, idx) => (
                            <span
                              key={idx}
                              className="bg-[#F4EFEA] text-[#8C7662] text-[9.5px] px-2.5 py-1 rounded-full font-medium"
                            >
                              • {note}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs text-[#534337]/75 line-clamp-3 leading-relaxed font-light">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-[#2C2520]/5 flex justify-between items-center">
                        <div className="text-xs text-[#8C7662]/80">
                          Origin:{" "}
                          <strong className="text-[#534337]">
                            {product.origin}
                          </strong>
                        </div>
                        <span className="text-xs font-bold px-4 py-2 bg-[#F4EFEA] group-hover:bg-[#534337] group-hover:text-white rounded-full transition-colors duration-300">
                          Sajikan & Seduh
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-[#F4EFEA] rounded-full flex items-center justify-center mx-auto text-[#8C7662]">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-serif font-bold text-[#2C2520]">
                  Kopi tidak ditemukan
                </h3>
                <p className="text-xs text-[#534337]/70 max-w-sm mx-auto">
                  Maaf, rasa atau karakteristik kopi yang Anda cari saat ini
                  tidak tersedia. Silakan gunakan filter lain.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setFilterCategory("All");
                  }}
                  className="text-xs font-bold text-amber-800 underline uppercase tracking-wider"
                >
                  Reset Filter & Pencarian
                </button>
              </div>
            )}
          </section>
        )}

        {/* ================= PAGE: ABOUT (OUR STORY) ================= */}
        {activeTab === "about" && (
          <section className="py-12">
            {/* Visual Header */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                    Behind The Craft
                  </span>
                  <h1 className="text-4xl md:text-5xl font-serif text-[#2C2520] tracking-tight leading-tight">
                    Dedicated to the pure art of specialty coffee
                  </h1>
                  <p className="text-xs md:text-sm text-[#534337]/80 leading-relaxed font-light">
                    Berawal dari garasi kecil di tahun 2018 sebagai wadah
                    penelitian rasa buah kopi nusantara, AURA kini tumbuh
                    menjadi laboratorium kurasi biji kopi internasional
                    terpercaya. Kami mengeksplorasi batas baru dari potensi rasa
                    kopi.
                  </p>
                  <p className="text-xs md:text-sm text-[#534337]/80 leading-relaxed font-light">
                    Kami percaya bahwa menyeduh kopi bukan sekadar rutinitas,
                    melainkan ritual sakral, momen kedamaian pribadi yang
                    mempertemukan ketenangan jiwa dan kemurnian rasa alam.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-500/5 blur-2xl -z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800"
                    alt="Brewing Coffee Laboratory"
                    className="rounded-[2.5rem] w-full aspect-[4/3] object-cover shadow-xl"
                  />
                </div>
              </div>
            </div>

            {/* Timeline Steps */}
            <div className="bg-[#F4EFEA]/30 py-20 border-y border-[#2C2520]/5">
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                    Traceability Process
                  </span>
                  <h2 className="text-3xl font-serif text-[#2C2520]">
                    Dari Pohon Hingga Cangkir Anda
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                  {[
                    {
                      num: "01",
                      title: "Ethical Sourcing",
                      desc: "Kami menyeleksi ceri merah kopi matang langsung ke perkebunan organik dengan elevasi di atas 1500 MDPL.",
                    },
                    {
                      num: "02",
                      title: "Controlled Fermentation",
                      desc: "Biji kopi diproses fermentasi anaerobik secara konstan untuk mengoptimalkan keunikan buah asli.",
                    },
                    {
                      num: "03",
                      title: "Micro-Roasting",
                      desc: "Dipanggang manual dengan sistem pemanas udara (air-flow) konveksi tinggi guna meminimalkan efek gosong pait.",
                    },
                    {
                      num: "04",
                      title: "Sensory Analysis",
                      desc: "Setiap batch diseduh melalui pengujian rasa ketat (Cupping Lab) untuk sertifikasi profil rasa.",
                    },
                  ].map((step, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-8 rounded-3xl border border-[#2C2520]/5 shadow-xs space-y-4"
                    >
                      <span className="text-4xl font-serif font-black text-[#8C7662]/20 block">
                        {step.num}
                      </span>
                      <h3 className="text-base font-serif font-bold text-[#2C2520]">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#534337]/75 leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Meet Roasters */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                    The Tastemakers
                  </span>
                  <h2 className="text-3xl font-serif text-[#2C2520]">
                    Apresiasi Tim Roaster Handal Kami
                  </h2>
                  <p className="text-xs text-[#534337]/80 leading-relaxed font-light">
                    Kualitas AURA dijaga ketat oleh para profesional
                    bersertifikat resmi Q-Grader Internasional dari Specialty
                    Coffee Association (SCA).
                  </p>
                </div>
                <div className="lg:col-span-7 grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <img
                      src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=400"
                      alt="Head Roaster"
                      className="rounded-3xl aspect-[3/4] object-cover w-full shadow-md"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2520]">
                        Renata Sembiring
                      </h4>
                      <p className="text-[10px] text-[#8C7662]">
                        Head of Sensory & Roasting
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <img
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
                      alt="Brewer Lab Coach"
                      className="rounded-3xl aspect-[3/4] object-cover w-full shadow-md"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2520]">
                        Dave Richardson
                      </h4>
                      <p className="text-[10px] text-[#8C7662]">
                        Chief Coffee Sourcing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= PAGE: CONTACT US ================= */}
        {activeTab === "contact" && (
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative">
            <div className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full bg-[#8C7662]/5 blur-3xl -z-10" />

            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7662] font-bold">
                Connect With Us
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-[#2C2520]">
                Hubungi Kami
              </h1>
              <p className="text-xs text-[#534337]/75 font-light">
                Ada pertanyaan mengenai kemitraan roastery, konsultasi menu
                cafe, atau pemesanan skala besar? Tim kami siap melayani Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Side Quick Info */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-[#F4EFEA]/40 p-8 rounded-3xl border border-[#2C2520]/5 space-y-8">
                  <h3 className="text-lg font-serif font-bold text-[#2C2520]">
                    AURA HQ Roastery
                  </h3>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#8C7662] border border-[#2C2520]/5 shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#2C2520]">
                          Alamat Kami
                        </h4>
                        <p className="text-xs text-[#534337]/75 mt-1 font-light">
                          Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta
                          Selatan, Indonesia
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#8C7662] border border-[#2C2520]/5 shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#2C2520]">
                          Kontak Telepon
                        </h4>
                        <p className="text-xs text-[#534337]/75 mt-1 font-light">
                          +62 (21) 420-2025
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#8C7662] border border-[#2C2520]/5 shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#2C2520]">
                          Jam Layanan Operasional
                        </h4>
                        <p className="text-xs text-[#534337]/75 mt-1 font-light">
                          Senin - Minggu | 07:00 AM - 10:00 PM WIB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Micro Map Mockup */}
                <div className="rounded-3xl overflow-hidden border border-[#2C2520]/5 aspect-[16/9] relative shadow-xs bg-neutral-200">
                  <div className="absolute inset-0 bg-[#F4EFEA] flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <MapPin className="w-8 h-8 text-[#8C7662]" />
                    <span className="text-xs font-bold text-[#2C2520]">
                      Interactive Map
                    </span>
                    <span className="text-[10px] text-[#8C7662]/80">
                      Senopati Coffee Belt, Jakarta
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side Interactive Form */}
              <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-[2.5rem] border border-[#2C2520]/5 shadow-sm space-y-6">
                <h3 className="text-lg font-serif font-bold text-[#2C2520]">
                  Kirim Pesan Langsung
                </h3>

                {contactSubmitted ? (
                  <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl border border-emerald-100 flex items-start gap-4 animate-fade-in">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold">
                        Pesan Terkirim dengan Sukses!
                      </h4>
                      <p className="text-[11px] text-emerald-800/80 mt-1">
                        Terima kasih atas pesan Anda. Konsultan spesialis kopi
                        kami akan menghubungi Anda kembali dalam kurun waktu
                        maks 1x24 jam.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                          Nama Lengkap
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="cth: Edward Cullen"
                          className="w-full bg-[#FDFBF7] text-xs px-4 py-3 rounded-xl border border-neutral-200 focus:border-[#8C7662] focus:outline-none focus:ring-1 focus:ring-[#8C7662]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                          Alamat Email
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="edward@auraroastery.com"
                          className="w-full bg-[#FDFBF7] text-xs px-4 py-3 rounded-xl border border-neutral-200 focus:border-[#8C7662] focus:outline-none focus:ring-1 focus:ring-[#8C7662]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-[#8C7662] font-semibold">
                        Pesan Anda
                      </label>
                      <textarea
                        required
                        rows="4"
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Tuliskan detail permohonan konsultasi roastery atau pesanan spesial..."
                        className="w-full bg-[#FDFBF7] text-xs px-4 py-3 rounded-xl border border-neutral-200 focus:border-[#8C7662] focus:outline-none focus:ring-1 focus:ring-[#8C7662] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#534337] hover:bg-[#3D3027] text-white text-xs font-bold tracking-widest uppercase transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      Kirim Pesan Sekarang <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ================= GLOBAL CUSTOMIZATION MODAL (COFFEE MAKER SIMULATOR) ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-[#2C2520]/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl border border-neutral-200 relative animate-scale-up my-auto">
            {/* Header / Close */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#534337] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Product Visual */}
              <div className="md:col-span-5 relative bg-neutral-100 min-h-[220px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2520]/80 via-[#2C2520]/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-[9.5px] uppercase tracking-widest text-white/80">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-xl font-serif font-bold leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <span className="text-[10px] text-amber-200 mt-1">
                    Origin: {selectedProduct.origin}
                  </span>
                </div>
              </div>

              {/* Customizer Panel */}
              <div className="md:col-span-7 p-6 md:p-8 space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8C7662] font-semibold mb-2 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" /> Sesuaikan Selera Anda
                  </h4>
                  <p className="text-[11px] text-[#534337]/75 font-light">
                    Customizer ini mensimulasikan takaran presisi penyajian oleh
                    Barista.
                  </p>
                </div>

                {/* Cup Size Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#2C2520] block">
                    1. Ukuran Cup (Sajian)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Small", details: "180ml (-$0.40)" },
                      { name: "Medium", details: "240ml (Standard)" },
                      { name: "Large", details: "360ml (+$0.80)" },
                    ].map((opt) => (
                      <button
                        key={opt.name}
                        onClick={() => setCustSize(opt.name)}
                        className={`p-2.5 rounded-xl border text-[10px] font-semibold text-center transition-all ${
                          custSize === opt.name
                            ? "bg-[#534337] text-white border-[#534337] shadow-sm"
                            : "bg-neutral-50 hover:bg-neutral-100 border-neutral-200 text-[#534337]"
                        }`}
                      >
                        <span className="block font-bold">{opt.name}</span>
                        <span className="text-[8.5px] font-light opacity-80">
                          {opt.details}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Milk Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#2C2520] block">
                    2. Jenis Susu
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Standard", details: "UHT Creamy" },
                      { name: "Oat", details: "Oatmilk (+$0.60)" },
                      { name: "Pistachio", details: "Nuts (+$0.60)" },
                    ].map((opt) => (
                      <button
                        key={opt.name}
                        onClick={() => setCustMilk(opt.name)}
                        className={`p-2.5 rounded-xl border text-[10px] font-semibold text-center transition-all ${
                          custMilk === opt.name
                            ? "bg-[#534337] text-white border-[#534337] shadow-sm"
                            : "bg-neutral-50 hover:bg-neutral-100 border-neutral-200 text-[#534337]"
                        }`}
                      >
                        <span className="block font-bold">{opt.name}</span>
                        <span className="text-[8.5px] font-light opacity-80">
                          {opt.details}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sweetness Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#2C2520] block">
                    3. Tingkat Kemanisan
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Less Sweet", "Normal", "Extra Sweet"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setCustSweet(opt)}
                        className={`p-2.5 rounded-xl border text-[10px] font-bold text-center transition-all ${
                          custSweet === opt
                            ? "bg-[#534337] text-white border-[#534337] shadow-sm"
                            : "bg-neutral-50 hover:bg-neutral-100 border-neutral-200 text-[#534337]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity and Final Add To Cart Button */}
                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 bg-neutral-100 p-1.5 rounded-full">
                    <button
                      onClick={() =>
                        setCustQuantity(Math.max(1, custQuantity - 1))
                      }
                      className="p-1 rounded-full bg-white hover:bg-neutral-200 text-[#534337] transition-all"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-[#2C2520]">
                      {custQuantity}
                    </span>
                    <button
                      onClick={() => setCustQuantity(custQuantity + 1)}
                      className="p-1 rounded-full bg-white hover:bg-neutral-200 text-[#534337] transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 rounded-full bg-[#534337] hover:bg-[#3D3027] text-white text-[11px] font-bold tracking-widest uppercase transition-colors duration-300 flex items-center justify-center gap-2 shadow-md"
                  >
                    Tambahkan ke Bag <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SLIDE-OUT CART PANEL ================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay background */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-[#2C2520]/60 backdrop-blur-sm transition-opacity duration-500"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            {/* Sliding Panel */}
            <div className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#2C2520]/5 animate-slide-left">
              {/* Header */}
              <div className="p-6 border-b border-[#2C2520]/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#8C7662]" />
                  <h3 className="text-base font-serif font-bold text-[#2C2520]">
                    Tas Belanja Anda
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-neutral-100 text-[#534337]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Item List Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.cartId}
                      className="flex gap-4 p-4 rounded-2xl bg-white border border-[#2C2520]/5 shadow-xs"
                    >
                      {/* Image Preview */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-neutral-100"
                      />

                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between">
                          <h4 className="text-xs font-bold text-[#2C2520] line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="text-xs font-bold text-[#2C2520]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1 text-[9px] text-[#8C7662]">
                          <span>{item.size} •</span>
                          <span>{item.milk} Milk •</span>
                          <span>{item.sweet}</span>
                        </div>

                        {/* Adjust qty buttons inside cart */}
                        <div className="pt-2 flex justify-between items-center">
                          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-lg">
                            <button
                              onClick={() =>
                                updateCartQuantity(item.cartId, -1)
                              }
                              className="p-0.5 rounded-md bg-white hover:bg-neutral-200 text-[#534337]"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="w-5 text-center text-[10px] font-bold text-[#2C2520]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.cartId, 1)}
                              className="p-0.5 rounded-md bg-white hover:bg-neutral-200 text-[#534337]"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          <button
                            onClick={() =>
                              updateCartQuantity(item.cartId, -item.quantity)
                            }
                            className="text-[10px] font-semibold text-amber-900 uppercase tracking-wider"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 pt-16">
                    <div className="w-16 h-16 bg-[#F4EFEA] rounded-full flex items-center justify-center text-[#8C7662]">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <h4 className="text-sm font-serif font-bold text-[#2C2520]">
                      Tas Belanja Kosong
                    </h4>
                    <p className="text-xs text-[#534337]/70 max-w-xs leading-relaxed font-light">
                      Anda belum menambahkan racikan kopi spesial apa pun ke
                      dalam tas belanja Anda.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo("menu");
                      }}
                      className="px-6 py-2.5 rounded-full bg-[#534337] text-white text-[10px] font-bold uppercase tracking-wider shadow-md"
                    >
                      Pilih Racikan Kopi
                    </button>
                  </div>
                )}
              </div>

              {/* Checkout Calculation Panel */}
              <div className="p-6 bg-[#F4EFEA]/40 border-t border-[#2C2520]/5 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#534337]/80">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#534337]/80">
                    <span>Estimasi Pajak & Layanan (10%)</span>
                    <span>${totalTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-serif font-bold text-sm text-[#2C2520] pt-2 border-t border-[#2C2520]/5">
                    <span>Total Pembayaran</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  disabled={cart.length === 0}
                  onClick={() => {
                    alert(
                      `Simulasi Checkout Sukses! Total tagihan Anda adalah $${grandTotal.toFixed(2)}. Terima kasih telah bertransaksi dengan AURA.`,
                    );
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-4 rounded-full bg-[#534337] hover:bg-[#3D3027] disabled:bg-neutral-300 disabled:cursor-not-allowed text-white text-xs font-bold tracking-widest uppercase transition-colors duration-300 flex items-center justify-center gap-2 shadow-md"
                >
                  Proses Pengiriman Kopi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#2C2520] text-white/80 py-16 mt-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1 Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white text-[#2C2520] flex items-center justify-center shadow-md">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-lg font-serif font-bold tracking-wider text-white">
                AURA ROASTERY
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Mengeksplorasi cita rasa kopi murni nusantara ke panggung
              internasional dengan standar seni kurasi laboratorium terbaik.
            </p>
          </div>

          {/* Col 2 Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              Navigasi Hub
            </h4>
            <ul className="space-y-2 text-xs font-light text-white/60">
              <li>
                <button
                  onClick={() => navigateTo("home")}
                  className="hover:text-white transition-colors text-left"
                >
                  Halaman Depan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("menu")}
                  className="hover:text-white transition-colors text-left"
                >
                  Menu & Katalog Rasa
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("about")}
                  className="hover:text-white transition-colors text-left"
                >
                  Filsafat & Roasters
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("contact")}
                  className="hover:text-white transition-colors text-left"
                >
                  Kemitraan & Hubungi Kami
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              Menu Kategori
            </h4>
            <ul className="space-y-2 text-xs font-light text-white/60">
              <li>
                <button
                  onClick={() => {
                    navigateTo("menu");
                    setFilterCategory("Espresso");
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Espresso Single
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    navigateTo("menu");
                    setFilterCategory("Cold Brew");
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Seduh Dingin (Cold Brew)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    navigateTo("menu");
                    setFilterCategory("Milk Coffee");
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Varian Susu Premium
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    navigateTo("menu");
                    setFilterCategory("Specialty");
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Spesialty Kopi Lab
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              Newsletter Berlangganan
            </h4>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Dapatkan pembaruan rilis batch kopi spesial terbatas kami langsung
              ke email Anda.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Alamat email..."
                className="bg-white/10 text-xs px-4 py-2.5 rounded-full focus:outline-none focus:ring-1 focus:ring-amber-500 flex-1 border border-transparent text-white placeholder-white/40"
              />
              <button
                onClick={() =>
                  alert(
                    "Terima kasih telah berlangganan newsletter premium AURA.",
                  )
                }
                className="p-2.5 rounded-full bg-white text-[#2C2520] hover:bg-neutral-100 transition-colors shrink-0"
              >
                <Check className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 mt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 gap-4">
          <p>© 2026 AURA Roastery & Lab. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">
              Syarat & Ketentuan
            </span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Kebijakan Privasi
            </span>
          </div>
        </div>
      </footer>

      {/* Tailwind Premium Micro-Animation Helpers */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
