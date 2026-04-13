"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterCard from '@/components/sections/footer/FooterCard';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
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
              { name: "Full Menu", id: "/menu" },
              { name: "Contact", id: "/#contact" },
            ]}
            brandName="Mr. Bagel"
          />
        </div>

        <div id="menu" data-section="menu">
            <PricingCardOne
                title="Full Menu"
                description="Explore our scratch-made breakfast, lunch, and pastry selections."
                textboxLayout="default"
                animationType="slide-up"
                useInvertedBackground={false}
                plans={[
                    { id: "lunch", badge: "Lunch", price: "$4.95 - $11.50", subtitle: "Lunch Specials", features: ["Hamburger $8.50", "Grilled Cheese $4.95", "BLT $6.95", "Chicken/Steak Bomb $11.50", "Wraps $8.95-$11.50", "Cobb Salad $10.50", "Garden Salad $7.95", "Caesar Salad $7.95", "Chef Salad $10.50", "Add Chicken +$2.00"] },
                    { id: "merch", badge: "Merch", price: "$15.53", subtitle: "Gear & Goods", features: ["MUG CLUB 20oz Mug"] },
                    { id: "beverages", badge: "Beverages", price: "Varies", subtitle: "Refreshments", features: ["Coffee", "Pepsi Products", "Tea", "Milk", "RedBull"] },
                    { id: "pastries", badge: "Pastries", price: "$1.00 - $4.66", subtitle: "Baked Goods", features: ["Muffins", "Cinnamon Bun $3.62", "Croissant $2.85", "Day Old Goodies $1.55", "Strudel $3.00", "Whoopie Pies $4.66", "Tony’s Donuts $1.00", "Blueberry Strudel $3.50", "Cookies $3.00", "Gluten Free Brownie $2.59", "Blueberry Muffin Top $1.55"] },
                    { id: "sides", badge: "Breakfast Sides", price: "$1.55 - $5.95", subtitle: "A la carte", features: ["Side Of Bacon (3 Pieces) $3.11", "Side Of Sausage (2 Patties) $3.11", "Single Egg $1.55", "Side Of Ham Steak $3.36", "Side Of Hash $3.88", "Side Of Toast (2 Pieces) $1.81", "Sharkbite Side $5.95", "Side Of Homefries $2.95", "SIDE OF LOX $3.88", "Hashbrown $1.55"] },
                    { id: "plates", badge: "Breakfast Plates", price: "$7.50 - $11.64", subtitle: "Served Hot", features: ["Cheese Omelette $8.28", "Western Omelette $11.13", "Meat & Cheese Omelette $10.87", "Veggie & Cheese Omelette $10.87", "2 Eggs Your Way $7.50", "Sharkbite Breakfast $11.64", "Breakfast Burrito $11.64", "Egg & Cheese Breakfast Quesadilla $8.28"] },
                    { id: "sandwiches", badge: "Breakfast Sandwiches", price: "$4.04 - $8.27", subtitle: "Signature Series", features: ["Oh-My Sandwich $7.76", "Buxton Bomb $8.27", "The Sarah $7.76", "Classic Breakfast Sandwich $4.04", "Western Breakfast Sandwich $7.76"] },
                    { id: "bagels", badge: "Bagels + Cream Cheese", price: "$6.21 - $24.84", subtitle: "Bulk & Cream Cheese", features: ["Bagel W/ Cream Cheese", "1/2 Dozen Bagels $12.42", "Dozen Bagels $24.84", "Day Old Bagels $6.21", "2oz Cream Cheese", "4oz Cream Cheese", "8oz Cream Cheese", "16oz Cream Cheese"] }
                ]}
            />
        </div>

        <div id="footer" data-section="footer">
          <FooterCard
            logoText="Mr. Bagel Gorham"
            socialLinks={[
              { icon: Instagram, href: "https://www.instagram.com/gorhammisterbagel/", ariaLabel: "Instagram" },
              { icon: Facebook, href: "https://www.facebook.com/MrBagelGorham/", ariaLabel: "Facebook" },
              { icon: MapPin, href: "#", ariaLabel: "13 New Portland Rd, Gorham, ME 04038" }
            ]}
            copyrightText="© 2025 Mr. Bagel Gorham. All rights reserved. 13 New Portland Rd, Gorham, ME 04038."
          />
          <div className="flex justify-center mt-8">
            <iframe 
                src="https://www.instagram.com/p/DFR-Gv0JzGZ/embed" 
                width="400" 
                height="480" 
                frameBorder="0" 
                scrolling="no" 
                allowTransparency={true}
            />
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}