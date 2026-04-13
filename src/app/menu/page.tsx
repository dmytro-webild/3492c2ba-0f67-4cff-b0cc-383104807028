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
            title="Full Menu"
            description="Our complete selection of fresh bagels, breakfast plates, and lunch wraps."
            useInvertedBackground={false}
            products={[
              { id: "1", name: "Signature Bagel Sandwich", price: "", imageSrc: "" },
              { id: "2", name: "Breakfast Wrap", price: "", imageSrc: "" },
              { id: "3", name: "Spanish Omelet Plate", price: "", imageSrc: "" },
              { id: "4", name: "Plain Bagel", price: "", imageSrc: "" },
              { id: "5", name: "Everything Bagel", price: "", imageSrc: "" },
              { id: "6", name: "Egg & Cheese Sandwich", price: "", imageSrc: "" },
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
