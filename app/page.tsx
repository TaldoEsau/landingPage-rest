import { Hero } from "@/components/hero/Hero";
import { Story } from "@/components/sections/Story";
import { Latkes } from "@/components/sections/Latkes";
import { Menu } from "@/components/sections/Menu";
import { Beverages } from "@/components/sections/Beverages";
import { Dessert } from "@/components/sections/Dessert";
import { Ingredients } from "@/components/sections/Ingredients";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Faqs } from "@/components/sections/Faqs";
import { GiftCards } from "@/components/sections/GiftCards";
import { Reserve } from "@/components/sections/Reserve";

export default function Page() {
  return (
    <main>
      <Hero />
      <Story />
      <Latkes />
      <Menu />
      <Beverages />
      <Dessert />
      <Ingredients />
      <GoogleReviews />
      <Faqs />
      <GiftCards />
      <Reserve />
    </main>
  );
}
