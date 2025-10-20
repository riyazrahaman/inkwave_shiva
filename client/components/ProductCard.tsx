import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  name: string;
  image: string;
  image1?: string;
  image2?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  discount?: number;
}

export default function ProductCard({
  name,
  image,
  image1,
  image2,
  price,
  originalPrice,
  rating,
  discount,
}: ProductCardProps) {
  const navigate = useNavigate();

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          className="w-[18.5px] h-[18.5px] fill-[#FFC633] text-[#FFC633]"
        />,
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative w-[18.5px] h-[18.5px]">
          <Star className="absolute inset-0 text-[#FFC633] opacity-30" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="fill-[#FFC633] text-[#FFC633]" />
          </div>
        </div>,
      );
    }

    return stars;
  };

  const handleClick = () => {
    window.scrollTo(0, 0);
    navigate("/product", {
      state: {
        product: {
          name,
          image,
          image1: image1 ?? image,
          image2: image2 ?? image,
          price,
          originalPrice,
          rating,
          discount,
        },
      },
    });
  };

  return (
    <div className="group cursor-pointer" onClick={handleClick}>
      <div className="bg-[#F0EEED] rounded-[20px] overflow-hidden mb-4 aspect-[295/298] relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="font-bold text-lg md:text-xl capitalize mb-2">{name}</h3>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center gap-1">{renderStars(rating)}</div>
        <span className="text-sm">
          <span className="text-black">{rating}</span>
          <span className="text-black/60">/5</span>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-bold text-2xl">${price}</span>
        {originalPrice && (
          <>
            <span className="font-bold text-2xl text-black/40 line-through">
              ${originalPrice}
            </span>
            {discount && (
              <span className="bg-red-500/10 text-[#FF3333] text-xs font-medium px-3.5 py-1.5 rounded-full">
                -{discount}%
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}
