import React, { createContext, ReactNode } from "react";
import { assests } from '../../public/assests/assests';

export interface ProductData {
  name: string;
  image: string;
  image1?: string;
  image2?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  discount?: number;
  category?: string;
}

export interface StoreContextType {
  newArrivals: ProductData[];
  topSelling: ProductData[];
  stationary: ProductData[];
  drinkWave: ProductData[];
  gifting: ProductData[];
}

export const StoreContext = createContext<StoreContextType | null>(null);

export const StoreContextProvider = ({ children }: { children: ReactNode }) => {
  const newArrivals: ProductData[] = [
    {
      name: "Round Neck T-shirts",
      image: assests.round1,
      image1: assests.round2,
      image2: assests.round3,
      price: 120,
      rating: 4.5,
      category: "newArrivals",
    },
    {
      name: "Polo T-shirts",
      image: assests.polo1,
      image1: assests.polo2,
      image2: assests.polo3,
      price: 240,
      originalPrice: 260,
      rating: 3.5,
      discount: 20,
      category: "newArrivals",
    },
    {
      name: "Hoodies",
      image: assests.hoodies1,
      image1: assests.hoodies2,
      image2: assests.hoodies3,
      price: 180,
      rating: 4.5,
      category: "newArrivals",
    },
    {
      name: "Sweat Shirts",
      image: assests.sweatshirt1,
      image1: assests.sweatshirt2,
      image2: assests.sweatshirt3,
      price: 130,
      originalPrice: 160,
      rating: 4.5,
      discount: 30,
      category: "newArrivals",
    },
    {
      name: "Cap",
      image: assests.cap1,
      image1: assests.cap2,
      image2: assests.cap3,
      price: 240,
      originalPrice: 260,
      rating: 3.5,
      discount: 20,
      category: "newArrivals",
    },
    {
      name: "Quick Dry T-shirts",
      image: assests.quick1,
      image1: assests.quick2,
      image2: assests.quick3,
      price: 180,
      rating: 4.5,
      category: "newArrivals",
    },
  ];

  const topSelling: ProductData[] = [
    {
      name: "StartUps",
      image: assests.startup,
      image1: assests.startup1,
      image2: assests.startup2,
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
      category: "topSelling",
    },
    {
      name: "Events & Promotions",
      image: assests.brandevents,
      image1: assests.brandevents1,
      image2: assests.brandevents2,
      price: 145,
      rating: 4.0,
      category: "topSelling",
    },
    {
      name: "Cafe & Restaurants",
      image: assests.cafe,
      image1: assests.cafe1,
      image2: assests.cafe2,
      price: 80,
      rating: 3.0,
      category: "topSelling",
    },
    {
      name: "Employee Engagement",
      image: assests.brand,
      image1: assests.brand1,
      image2: assests.brand2,
      price: 210,
      rating: 4.5,
      category: "topSelling",
    },
  ];

  const stationary: ProductData[] = [
    {
      name: "Business Cards",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
      category: "stationary",
    },
    {
      name: "Id Cards",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=588",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=150",
      price: 145,
      rating: 4.0,
      category: "stationary",
    },
    {
      name: "Diaries",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=150",
      price: 80,
      rating: 3.0,
      category: "stationary",
    },
    {
      name: "Pen",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=504",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=150",
      price: 210,
      rating: 4.5,
      category: "stationary",
    },
  ];

  const drinkWave: ProductData[] = [
    {
      name: "Sipper Bottles",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
      category: "drinkWave",
    },
    {
      name: "Custom Printed Mugs",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=588",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=150",
      price: 145,
      rating: 4.0,
      category: "drinkWave",
    },
    {
      name: "Travel Mugs",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=150",
      price: 80,
      rating: 3.0,
      category: "drinkWave",
    },
    {
      name: "Spill Free Mugs",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=504",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=150",
      price: 210,
      rating: 4.5,
      category: "drinkWave",
    },
  ];

  const gifting: ProductData[] = [
    {
      name: "Sublimation Pillows",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/ccf3226aaf2b1d5fc854046e4a85d7f1b1126cd2?width=150",
      price: 212,
      originalPrice: 232,
      rating: 5.0,
      discount: 20,
      category: "gifting",
    },
    {
      name: "Photo Frames",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=588",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/8ee068a8aa0dab44e438466efe12bc26c7c6bfaf?width=150",
      price: 145,
      rating: 4.0,
      category: "gifting",
    },
    {
      name: "Key Chains",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=592",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/e551af5ec708f3bcf7696dd4e2f94071a9d2a1da?width=150",
      price: 80,
      rating: 3.0,
      category: "gifting",
    },
    {
      name: "Mouse Pads",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=504",
      image1:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=300",
      image2:
        "https://api.builder.io/api/v1/image/assets/TEMP/39c3606a47758a2493ba802006ec1bceb53bda67?width=150",
      price: 210,
      rating: 4.5,
      category: "gifting",
    },
  ];

  const contextValue: StoreContextType = {
    newArrivals,
    topSelling,
    stationary,
    drinkWave,
    gifting,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContext;
