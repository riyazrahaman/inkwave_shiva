import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Star, ChevronRight, Minus, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { assests } from "../../public/assests/assests";

interface ProductData {
  name: string;
  image: string;
  image1:string,
  image2 : string,
  price: number;
  originalPrice?: number;
  rating: number;
  discount?: number;
  category?: string;
}

export default function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product as ProductData;

  const [selectedSize, setSelectedSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState("reviews");
  // selectedImage state will be initialized after productData is defined

  // Default product if no data is passed
  const defaultProduct: ProductData = {
    name: "One Life Graphic T-shirt",
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/cd1135072f7109ab1173d333377eb1fe56584551?width=888",
    image1:"",
    image2 :"",
    price: 260,
    originalPrice: 300,
    rating: 4.5,
    discount: 40,
  };

  const productData = product || defaultProduct;

  const [selectedImage, setSelectedImage] = useState(productData.image);

  const thumbnails = [
    productData.image,
    productData.image1,
    productData.image2
  ];

  const colors = ["#4F4631", "#314F4A", "#31344F"];
  const sizes = ["Small", "Medium", "Large", "X-Large"];

  const reviews = [
    {
      name: "Samantha D.",
      rating: 4.5,
      verified: true,
      date: "August 14, 2023",
      text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
    },
    {
      name: "Alex M.",
      rating: 4,
      verified: true,
      date: "August 15, 2023",
      text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",
    },
    {
      name: "Ethan R.",
      rating: 3.5,
      verified: true,
      date: "August 16, 2023",
      text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
    },
    {
      name: "Olivia P.",
      rating: 4,
      verified: true,
      date: "August 17, 2023",
      text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
    },
    {
      name: "Liam K.",
      rating: 4,
      verified: true,
      date: "August 18, 2023",
      text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
    },
    {
      name: "Ava H.",
      rating: 4.5,
      verified: true,
      date: "August 19, 2023",
      text: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.",
    },
  ];

  // Home page product sections
  const newArrivals = [
    {
      name: "Round Neck T-shirts",
      image: assests?.round1,
      image1: assests?.round2,
      image2: assests?.round3,
      price: 120,
      rating: 4.5,
    },
    // ...existing code for newArrivals
  ];
  const topSelling = [
    {
      name: "StartUps",
      image: assests?.startup,
      image1: assests?.startup1,
      image2: assests?.startup2,
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
    },
    // ...existing code for topSelling
  ];
  const stationary = [
    {
      name: "Business Cards",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
    },
    // ...existing code for stationary
  ];
  const drinkWave = [
    {
      name: "Sipper Bottles",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
    },
    // ...existing code for drinkWave
  ];
  const gifting = [
    {
      name: "Sublimation Pillows",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2: "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
    },
    // ...existing code for gifting
  ];

  // Helper to determine which section a product belongs to.
  // Compare by name or image URL to be more robust.
  function getSectionName(product) {
    const sameProduct = (p: any, target: any) => {
      if (!p || !target) return false;
      if (p.name && target.name && p.name === target.name) return true;
      if (p.image && target.image && p.image === target.image) return true;
      if (p.image1 && target.image && p.image1 === target.image) return true;
      if (p.image2 && target.image && p.image2 === target.image) return true;
      return false;
    };

    if (newArrivals.some((p) => sameProduct(p, product))) return "newArrivals";
    if (topSelling.some((p) => sameProduct(p, product))) return "topSelling";
    if (stationary.some((p) => sameProduct(p, product))) return "stationary";
    if (drinkWave.some((p) => sameProduct(p, product))) return "drinkWave";
    if (gifting.some((p) => sameProduct(p, product))) return "gifting";
    return null;
  }

  // Show one representative product from each other section (exclude the current section)
  const currentSection = getSectionName(productData);

  const sectionMap = [
    { key: "newArrivals", route: "/apparel", products: newArrivals },
    { key: "topSelling", route: "/business-needs", products: topSelling },
    { key: "stationary", route: "/stationery", products: stationary },
    { key: "drinkWave", route: "/drink-wave", products: drinkWave },
    { key: "gifting", route: "/gifting", products: gifting },
  ];

  const relatedProducts = sectionMap
    .filter((s) => s.key !== currentSection)
    .map((s) => {
      const prod = s.products && s.products.length ? s.products[0] : null;
      if (!prod) return null;
      return { ...prod, _route: s.route } as ProductData & { _route: string };
    })
    .filter(Boolean) as Array<ProductData & { _route: string }>;

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          className="w-5 h-5 sm:w-6 sm:h-6 fill-[#FFC633] text-[#FFC633]"
        />,
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative w-5 h-5 sm:w-6 sm:h-6">
          <Star className="absolute inset-0 text-[#FFC633] opacity-30" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="fill-[#FFC633] text-[#FFC633]" />
          </div>
        </div>,
      );
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header/>
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-5 md:py-6">
        <div className="flex items-center gap-2 text-sm md:text-base">
          <button
            onClick={() => navigate("/")}
            className="text-black/60 hover:text-black transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-4 h-4 text-black/60" />
          <button className="text-black/60 hover:text-black transition-colors">
            Shop
          </button>
          <ChevronRight className="w-4 h-4 text-black/60" />
          <button className="text-black/60 hover:text-black transition-colors">
            Men
          </button>
          <ChevronRight className="w-4 h-4 text-black/60" />
          <span className="text-black font-medium">T-shirts</span>
        </div>
      </div>

      {/* Product Section */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-20 pb-12 md:pb-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {/* Left - Images */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">
              {thumbnails.map((thumb, index) => (
                <div key={index} className="flex-shrink-0">
                  <div
                    className={`w-20 h-20 md:w-[152px] md:h-[167px] rounded-xl md:rounded-[20px] overflow-hidden border ${selectedImage === thumb ? "border-black" : "border-transparent"} cursor-pointer hover:border-black/50 transition-colors`}
                    onClick={() => setSelectedImage(thumb)}
                  >
                    <img
                      src={thumb}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <div className="w-full aspect-[444/530] rounded-[20px] overflow-hidden bg-[#F0EEED]">
                <img
                  src={selectedImage}
                  alt={productData.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="space-y-4 md:space-y-6">
            <h1 className="font-['Integral_CF'] text-2xl sm:text-3xl md:text-[40px] md:leading-[48px] font-bold">
              {productData.name}
            </h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {renderStars(productData.rating)}
              </div>
              <span className="text-sm md:text-base">
                <span className="text-black">{productData.rating}</span>
                <span className="text-black/60">/5</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold text-2xl md:text-[32px]">
                ${productData.price}
              </span>
              {productData.originalPrice && (
                <>
                  <span className="font-bold text-2xl md:text-[32px] text-black/30 line-through">
                    ${productData.originalPrice}
                  </span>
                  {productData.discount && (
                    <span className="bg-red-500/10 text-[#FF3333] text-xs md:text-base font-medium px-3 md:px-3.5 py-1.5 md:py-[6px] rounded-full">
                      -{productData.discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="text-black/60 text-sm md:text-base leading-relaxed">
              This graphic t-shirt which is perfect for any occasion. Crafted
              from a soft and breathable fabric, it offers superior comfort and
              style.
            </p>

            <div className="border-t border-black/10 pt-6">
              <p className="text-black/60 text-sm md:text-base mb-4">
                Select Colors
              </p>
              <div className="flex items-center gap-4">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    className={`w-9 h-9 md:w-[37px] md:h-[37px] rounded-full relative ${index === 0 ? "ring-2 ring-offset-2 ring-black/20" : ""}`}
                    style={{ backgroundColor: color }}
                  >
                    {index === 0 && (
                      <svg
                        className="absolute inset-0 m-auto w-4 h-4 md:w-5 md:h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M20 6L9 17L4 12"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <p className="text-black/60 text-sm md:text-base mb-4">
                Choose Size
              </p>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base transition-colors ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "bg-[#F0F0F0] text-black/60 hover:bg-black/5"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-5 bg-[#F0F0F0] rounded-full px-5 py-3 md:px-6 md:py-4 w-full sm:w-auto">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-black hover:text-black/70 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="font-medium text-base min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-black hover:text-black/70 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <Button className="flex-1 bg-black text-white rounded-full px-14 py-6 md:py-4 text-base font-medium hover:bg-black/90 h-auto">
                  Add to Cart
                </Button>
                <Button className="flex-1 bg-black text-white rounded-full px-14 py-6 md:py-4 text-base font-medium hover:bg-black/90 h-auto">
                  Bulk Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-20 pb-12 md:pb-16">
        <div className="border-t border-black/10">
          <div className="flex items-center justify-between md:justify-center gap-8 md:gap-12 overflow-x-auto py-6">
            <button
              onClick={() => setSelectedTab("details")}
              className={`text-lg md:text-xl whitespace-nowrap pb-2 transition-colors ${
                selectedTab === "details"
                  ? "text-black font-medium border-b-2 border-black"
                  : "text-black/60"
              }`}
            >
              Product Details
            </button>
            <button
              onClick={() => setSelectedTab("reviews")}
              className={`text-lg md:text-xl whitespace-nowrap pb-2 transition-colors ${
                selectedTab === "reviews"
                  ? "text-black font-medium border-b-2 border-black"
                  : "text-black/60"
              }`}
            >
              Rating & Reviews
            </button>
            <button
              onClick={() => setSelectedTab("faqs")}
              className={`text-lg md:text-xl whitespace-nowrap pb-2 transition-colors ${
                selectedTab === "faqs"
                  ? "text-black font-medium border-b-2 border-black"
                  : "text-black/60"
              }`}
            >
              FAQs
            </button>
          </div>
        </div>

        {/* Reviews Content */}
        {selectedTab === "reviews" && (
          <div className="pt-6 md:pt-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-xl md:text-2xl">All Reviews</h3>
                <span className="text-black/60 text-sm md:text-base">
                  (451)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full w-12 h-12 border-black/10"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 6h18M7 12h10M11 18h2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full px-5 py-3 border-black/10 gap-2"
                >
                  <span className="text-sm md:text-base">Latest</span>
                  <ChevronRight className="w-4 h-4 rotate-90" />
                </Button>
                <Button className="bg-black text-white rounded-full px-5 py-3 text-sm md:text-base hover:bg-black/90">
                  Write a Review
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="border border-black/10 rounded-[20px] p-6 md:p-8"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {renderStars(review.rating)}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h4 className="font-bold text-lg md:text-xl">
                      {review.name}
                    </h4>
                    {review.verified && (
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 2C10.0716 2 8.18657 2.57183 6.58319 3.64317C4.97982 4.71451 3.73013 6.23726 2.99218 8.01884C2.25422 9.80042 2.06114 11.7608 2.43735 13.6521C2.81355 15.5434 3.74215 17.2807 5.10571 18.6443C6.46928 20.0079 8.20656 20.9365 10.0979 21.3127C11.9892 21.6889 13.9496 21.4958 15.7312 20.7578C17.5127 20.0199 19.0355 18.7702 20.1068 17.1668C21.1782 15.5634 21.75 13.6784 21.75 11.75C21.7473 9.16498 20.7192 6.68661 18.8913 4.85872C17.0634 3.03084 14.585 2.00273 12 2ZM16.2806 10.0306L11.0306 15.2806C10.961 15.3504 10.8783 15.4057 10.7872 15.4434C10.6962 15.4812 10.5986 15.5006 10.5 15.5006C10.4014 15.5006 10.3038 15.4812 10.2128 15.4434C10.1218 15.4057 10.039 15.3504 9.96938 15.2806L7.71938 13.0306C7.57865 12.8899 7.49959 12.699 7.49959 12.5C7.49959 12.301 7.57865 12.1101 7.71938 11.9694C7.86011 11.8286 8.05098 11.7496 8.25 11.7496C8.44903 11.7496 8.6399 11.8286 8.78063 11.9694L10.5 13.6897L15.2194 8.96937C15.2891 8.89969 15.3718 8.84442 15.4628 8.8067C15.5539 8.76899 15.6515 8.74958 15.75 8.74958C15.8486 8.74958 15.9461 8.76899 16.0372 8.8067C16.1282 8.84442 16.2109 8.89969 16.2806 8.96937C16.3503 9.03906 16.4056 9.12178 16.4433 9.21283C16.481 9.30387 16.5004 9.40145 16.5004 9.5C16.5004 9.59855 16.481 9.69613 16.4433 9.78717C16.4056 9.87822 16.3503 9.96094 16.2806 10.0306Z"
                          fill="#01AB31"
                        />
                      </svg>
                    )}
                  </div>
                  <p className="text-black/60 leading-[22px] mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <p className="text-black/60 text-sm md:text-base">
                    Posted on {review.date}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                className="rounded-full px-12 py-6 border-black/10 text-base hover:bg-black hover:text-white h-auto"
              >
                Load More Reviews
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* You Might Also Like */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-20 pb-12 md:pb-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          YOU MIGHT ALSO LIKE
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {relatedProducts.map((prod, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onClick={() => {
                window.scrollTo(0, 0);
                // navigate to the section page for this product
                // prod._route was added when building relatedProducts
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                navigate(prod._route || "/");
              }}
            >
              <div className="bg-[#F0EEED] rounded-[20px] overflow-hidden mb-4 aspect-[295/298] relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-lg md:text-xl mb-2">{prod.name}</h3>
              <div className="text-xs font-semibold text-black/60 mb-2">{prod.category}</div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  {renderStars(prod.rating)}
                </div>
                <span className="text-sm">
                  <span className="text-black">{prod.rating}</span>
                  <span className="text-black/60">/5</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl md:text-2xl">
                  ${prod.price}
                </span>
                {prod.originalPrice && (
                  <>
                    <span className="font-bold text-xl md:text-2xl text-black/40 line-through">
                      ${prod.originalPrice}
                    </span>
                    {prod.discount && (
                      <span className="bg-red-500/10 text-[#FF3333] text-xs font-medium px-2.5 py-1 rounded-full">
                        -{prod.discount}%
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
