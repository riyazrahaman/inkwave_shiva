import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {assests} from "../../public/assests/assests";
import { useNavigate, Link } from "react-router-dom";
import { useContext } from "react";
import StoreContext from "@/context/StoreContext";
import './Index.css'
export default function Index() {
  const navigate = useNavigate();
  const { newArrivals, topSelling, stationary, drinkWave, gifting } = useContext(StoreContext) || {};

 

  const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
      verified: true,
    },
    {
      name: "Alex K.",
      rating: 5,
      text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
      verified: true,
    },
    {
      name: "James L.",
      rating: 5,
      text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
      verified: true,
    },
  ];

  const renderStars = (count: number) => {
    return Array(count)
      .fill(0)
      .map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-[#FFC633] text-[#FFC633]" />
      ));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#F2F0F1] relative overflow-visible">
        <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-8 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left - Text */}
            <div className="order-1 md:order-1 space-y-6 md:space-y-8">
              <h1 className="font-['Integral_CF'] text-3xl sm:text-4xl md:text-5xl lg:text-[64px] lg:leading-[64px] font-bold">
                FIND CLOTHES THAT MATCHES YOUR STYLE
              </h1>
              <p className="text-black/60 text-sm sm:text-base md:leading-[22px] max-w-[600px]">
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>
              <Button className="bg-black text-white rounded-full px-12 py-3 sm:px-14 sm:py-4 text-base font-medium hover:bg-black/90 h-auto">
                Shop Now
              </Button>

              <div className="flex flex-wrap items-center gap-6 md:gap-8 pt-6">
                <div>
                  <div className="font-bold text-2xl sm:text-3xl md:text-[40px]">
                    200+
                  </div>
                  <div className="text-black/60 text-sm md:text-base">
                    International Brands
                  </div>
                </div>
                <div className="h-10 md:h-[74px] w-px bg-black/10" />
                <div>
                  <div className="font-bold text-2xl sm:text-3xl md:text-[40px]">
                    2,000+
                  </div>
                  <div className="text-black/60 text-sm md:text-base">
                    High-Quality Products
                  </div>
                </div>
                <div className="h-10 md:h-[74px] w-px bg-black/10" />
                <div>
                  <div className="font-bold text-2xl sm:text-3xl md:text-[40px]">
                    30,000+
                  </div>
                  <div className="text-black/60 text-sm md:text-base">
                    Happy Customers
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image: people positioned to the right */}
            <div className="order-2 md:order-2 w-full relative">
              <div className="hidden md:block absolute inset-y-0 right-0 w-7/12 lg:w-6/12 z-10">
                <div
                  className="h-full w-full bg-no-repeat bg-cover"
                  style={{
                    backgroundImage:
                      "url('https://cdn.builder.io/api/v1/image/assets%2F6c9f6f524296470799a7e56004e98d96%2F9caab5aea0c84dd2af967188e0b2e733?format=webp&width=2880')",
                    backgroundPosition: "center right",
                  }}
                />
              </div>

              <div className="block md:hidden w-full">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F6c9f6f524296470799a7e56004e98d96%2F9caab5aea0c84dd2af967188e0b2e733?format=webp&width=800"
                  alt="Two models standing"
                  className="w-full h-[420px] sm:h-[520px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative stars (only visible on md+) */}
        <svg
          className="hidden md:block absolute top-20 right-12 w-[104px] h-[104px] pointer-events-none"
          viewBox="0 0 104 104"
          fill="none"
        >
          <path
            d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z"
            fill="black"
          />
        </svg>

        <svg
          className="hidden md:block absolute top-64 right-64 w-14 h-14 pointer-events-none"
          viewBox="0 0 56 56"
          fill="none"
        >
          <path
            d="M28 0C28.9506 15.0527 40.9472 27.0495 56 28C40.9472 28.9506 28.9506 40.9472 28 56C27.0495 40.9472 15.0527 28.9506 0 28C15.0527 27.0495 27.0495 15.0527 28 0Z"
            fill="black"
          />
        </svg>
      </section>

      {/* Brands Section */}
      <section className="scroll">
        <div className="marquee-container">
          <div className="marquee-text p-3">APPREL&nbsp;&nbsp;&nbsp;&nbsp;BUSINESS NEEDS&nbsp;&nbsp;&nbsp;&nbsp;    GIFTING&nbsp;&nbsp;&nbsp;&nbsp;    STATIONERY &nbsp;&nbsp;&nbsp;&nbsp;   DRINK WAVE</div>
        </div>
      </section>

  {/* New Arrivals */}
  <section id="apparel" className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          APPAREL
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {newArrivals.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="flex justify-center">
          <Link to="/apparel">
            <Button
              variant="outline"
              className="rounded-full px-14 py-6 text-base font-medium border-black/10 hover:bg-black hover:text-white h-auto"
            >
              View All
            </Button>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1240px] mx-auto px-4 md:px-20">
        <div className="h-px bg-black/10" />
      </div>

      {/* Top Selling */}
      <section id="business-needs" className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          SHOP BY BUSINESS NEEDS
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {topSelling.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="flex justify-center">
          <Link to="/business-needs">
            <Button
              variant="outline"
              className="rounded-full px-14 py-6 text-base font-medium border-black/10 hover:bg-black hover:text-white h-auto"
            >
              View All
            </Button>
          </Link>
        </div>
      </section>

      <section id="gifting" className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          GIFTING & ESSENTIALS
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {gifting.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="flex justify-center">
          <Link to="/gifting">
            <Button
              variant="outline"
              className="rounded-full px-14 py-6 text-base font-medium border-black/10 hover:bg-black hover:text-white h-auto"
            >
              View All
            </Button>
          </Link>
        </div>
      </section>

      <section id="stationery" className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          CUSTOM STATIONERY
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {stationary.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="flex justify-center">
          <Link to="/stationery">
            <Button
              variant="outline"
              className="rounded-full px-14 py-6 text-base font-medium border-black/10 hover:bg-black hover:text-white h-auto"
            >
              View All
            </Button>
          </Link>
        </div>
      </section>
      
      <section id="drink-wave" className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          DRINK WAVE
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {drinkWave.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="flex justify-center">
          <Link to="/drink-wave">
            <Button
              variant="outline"
              className="rounded-full px-14 py-6 text-base font-medium border-black/10 hover:bg-black hover:text-white h-auto"
            >
              View All
            </Button>
          </Link>
        </div>
      </section>

      {/* Browse by Dress Style */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <div className="bg-[#F0F0F0] rounded-[40px] px-6 md:px-16 py-12 md:py-16">
          <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16">
            BROWSE BY dress STYLE
          </h2>
          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            <div className="relative bg-white rounded-[20px] overflow-hidden h-[190px] md:h-[289px] group cursor-pointer">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/3ef07db25253257f38c9abe5069ee34579d5e021?width=1946"
                alt="Casual"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="absolute top-6 left-6 md:left-9 font-bold text-2xl md:text-4xl">
                Casual
              </h3>
            </div>
            <div className="relative bg-white rounded-[20px] overflow-hidden h-[190px] md:h-[289px] md:col-span-2 group cursor-pointer">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/065b8471c8380c10da7639d30d08aa8357a2a554?width=2612"
                alt="Formal"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="absolute top-6 left-6 md:left-9 font-bold text-2xl md:text-4xl">
                Formal
              </h3>
            </div>
            <div className="relative bg-white rounded-[20px] overflow-hidden h-[190px] md:h-[289px] md:col-span-2 group cursor-pointer">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/3e7dcc1c5903b7c5d950471d08d04a43c66f7ca9?width=1540"
                alt="Party"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="absolute top-6 left-6 md:left-9 font-bold text-2xl md:text-4xl">
                Party
              </h3>
            </div>
            <div className="relative bg-white rounded-[20px] overflow-hidden h-[190px] md:h-[289px] group cursor-pointer">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/4bc201c52bbce4b2f0ac28c671584bb08b929aa1?width=904"
                alt="Gym"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="absolute top-6 left-6 md:left-9 font-bold text-2xl md:text-4xl">
                Gym
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
        <div className="flex items-center justify-between mb-10 md:mb-12">
          <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold">
            OUR HAPPY CUSTOMERS
          </h2>
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 overflow-x-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="border border-black/10 rounded-[20px] p-7 md:p-8 min-w-[320px] md:min-w-0"
            >
              <div className="flex items-center gap-2 mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <h4 className="font-bold text-xl">{testimonial.name}</h4>
                {testimonial.verified && (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C10.0716 2 8.18657 2.57183 6.58319 3.64317C4.97982 4.71451 3.73013 6.23726 2.99218 8.01884C2.25422 9.80042 2.06114 11.7608 2.43735 13.6521C2.81355 15.5434 3.74215 17.2807 5.10571 18.6443C6.46928 20.0079 8.20656 20.9365 10.0979 21.3127C11.9892 21.6889 13.9496 21.4958 15.7312 20.7578C17.5127 20.0199 19.0355 18.7702 20.1068 17.1668C21.1782 15.5634 21.75 13.6784 21.75 11.75C21.7473 9.16498 20.7192 6.68661 18.8913 4.85872C17.0634 3.03084 14.585 2.00273 12 2ZM16.2806 10.0306L11.0306 15.2806C10.961 15.3504 10.8783 15.4057 10.7872 15.4434C10.6962 15.4812 10.5986 15.5006 10.5 15.5006C10.4014 15.5006 10.3038 15.4812 10.2128 15.4434C10.1218 15.4057 10.039 15.3504 9.96938 15.2806L7.71938 13.0306C7.57865 12.8899 7.49959 12.699 7.49959 12.5C7.49959 12.301 7.57865 12.1101 7.71938 11.9694C7.86011 11.8286 8.05098 11.7496 8.25 11.7496C8.44903 11.7496 8.6399 11.8286 8.78063 11.9694L10.5 13.6897L15.2194 8.96937C15.2891 8.89969 15.3718 8.84442 15.4628 8.8067C15.5539 8.76899 15.6515 8.74958 15.75 8.74958C15.8486 8.74958 15.9461 8.76899 16.0372 8.8067C16.1282 8.84442 16.2109 8.89969 16.2806 8.96937C16.3503 9.03906 16.4056 9.12178 16.4433 9.21283C16.481 9.30387 16.5004 9.40145 16.5004 9.5C16.5004 9.59855 16.481 9.69613 16.4433 9.78717C16.4056 9.87822 16.3503 9.96094 16.2806 10.0306Z"
                      fill="#01AB31"
                    />
                  </svg>
                )}
              </div>
              <p className="text-black/60 leading-[22px]">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
