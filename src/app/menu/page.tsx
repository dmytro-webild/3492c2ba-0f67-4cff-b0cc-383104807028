"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Instagram, Facebook, MapPin } from "lucide-react";

export default function FullMenuPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/#about" },
              { name: "Full Menu", id: "/menu" },
              { name: "Testimonials", id: "/#testimonials" },
              { name: "Contact", id: "/#contact" },
            ]}
            brandName="Mr. Bagel"
          />
        </div>

        <div id="menu" data-section="menu">
          <ProductCardOne
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            title="Our Full Menu"
            description="Fresh, local ingredients prepared daily. Prices are omitted for your convenience."
            useInvertedBackground={false}
            products={[
              { id: "m1", name: "Signature Bagel Sandwich", price: "", imageSrc: "" },
              { id: "m2", name: "Breakfast Wrap", price: "", imageSrc: "" },
              { id: "m3", name: "Plain Bagel", price: "", imageSrc: "" },
              { id: "m4", name: "Everything Bagel", price: "", imageSrc: "" },
              { id: "m5", name: "Egg & Cheese Sandwich", price: "", imageSrc: "" },
              { id: "m6", name: "Assorted Pastries", price: "", imageSrc: "" },
              { id: "m7", name: "Coffee & Beverages", price: "", imageSrc: "" },
              { id: "m8", name: "Breakfast Sides", price: "", imageSrc: "" },
              { id: "m9", name: "French Toast", price: "", imageSrc: "" },
              { id: "m10", name: "Pancakes", price: "", imageSrc: "" },
              { id: "m11", name: "Breakfast Plates", price: "", imageSrc: "" },
              { id: "m12", name: "Bagels", price: "", imageSrc: "" },
              { id: "m13", name: "Merch", price: "", imageSrc: "" }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterCard
            logoText="Mr. Bagel Gorham"
            socialLinks={[
              { icon: Instagram, href: "#", ariaLabel: "Instagram" },
              { icon: Facebook, href: "#", ariaLabel: "Facebook" },
              { icon: MapPin, href: "#", ariaLabel: "Location" }
            ]}
            copyrightText="© 2025 Mr. Bagel Gorham. All rights reserved."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
