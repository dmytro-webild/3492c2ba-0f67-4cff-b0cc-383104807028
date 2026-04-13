"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Coffee, Instagram, Facebook, MapPin } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Menu",          id: "menu"},
        {
          name: "Testimonials",          id: "testimonials"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Mr. Bagel"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars"}}
      title="Gorham's Favorite Local Spot for Fresh Bagels & Full Breakfast"
      description="Start your day the right way. From scratch-made breakfast plates to legendary lunch wraps, come experience the warmth and quality that keeps our locals coming back every single day."
      tag="Since 2012 - Serving Gorham with Love"
      buttons={[
        {
          text: "View Full Menu",          href: "#menu"},
        {
          text: "Contact Us",          href: "#contact"},
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJ0t0AzWEA1zu6ou9EvdZJLTtm/uploaded-1776093445959-rw6mue2h.png",          imageAlt: "Fresh artisan bagel sandwich"},
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJ0t0AzWEA1zu6ou9EvdZJLTtm/uploaded-1776093445959-dczfvy9h.png",          imageAlt: "Croissants and fresh breakfast"}
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Rated 4.8/5 by our amazing Gorham community"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Story"
      title="Cooking with Love & Community Spirit"
      description="At Mr. Bagel Gorham, we are more than just a bagel shop. We are a family of passionate foodies dedicated to serving the most authentic, freshly cooked breakfasts and lunches in town. Every meal is made to order, and every guest is treated like a regular."
      subdescription="Whether you're stopping in for a quick morning coffee or sitting down for a full breakfast plate with friends, you'll feel the local heart in every bite. Come join us at 13 New Portland Rd!"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJ0t0AzWEA1zu6ou9EvdZJLTtm/uploaded-1776093445959-5gfka3co.png"
      imageAlt="Friendly staff inside Mr. Bagel"
      icon={Coffee}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",          name: "Breakfast Burrito",          price: "$11.64",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJ0t0AzWEA1zu6ou9EvdZJLTtm/uploaded-1776093445960-aaw5kzmk.png"},
        {
          id: "2",          name: "Classic Breakfast Sandwich",          price: "$4.04",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJ0t0AzWEA1zu6ou9EvdZJLTtm/uploaded-1776093445960-4j6162y3.png"},
        {
          id: "3",          name: "Western Omelette",          price: "$11.13",          imageSrc: "http://img.b2bpic.net/free-photo/spanich-omelet-plate_74190-5956.jpg"},
      ]}
      title="Fresh From Our Kitchen"
      description="Explore our delicious selection of breakfast plates, sandwiches, and fresh baked goods."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",          name: "Chelle",          date: "5 months ago",          title: "Regular Customer",          quote: "Nancy remembers you by name no matter how many times you come in! They are an amazing group of women who really care about their community!",          tag: "Delicious",          avatarSrc: "http://img.b2bpic.net/free-photo/woman-having-virtual-date_23-2149307212.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-dosa-assortment_23-2149086037.jpg?_wi=2",          imageAlt: "smiling customer portrait casual"},
        {
          id: "2",          name: "TriosGaming",          date: "a month ago",          title: "Breakfast Regular",          quote: "I am a regular at the Gorham location simply because of the staff and the great energy with a smile I am greeted with each and every time.",          tag: "Great Service",          avatarSrc: "http://img.b2bpic.net/free-photo/fashionable-handsome-male-student-with-thick-beard-sitting-wooden-table-with-mug-drinking-coffee-having-happy-cheerful-face-expression_273609-1763.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-delicious-tiramisu-cafe_1303-25273.jpg",          imageAlt: "smiling customer portrait casual"},
      ]}
      title="Loved by Gorham Locals"
      description="See why we're considered the best local breakfast gem in town."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "What are your operating hours?",          content: "We open at 6 AM every Tuesday through Sunday. We are closed on Mondays."},
        {
          id: "2",          title: "Can I eat in?",          content: "Yes! We have plenty of seating for you to enjoy your breakfast or lunch with friends and family."},
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know about visiting Mr. Bagel Gorham."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{ variant: "radial-gradient" }}
      text="Call us at (207) 839-2802 to place your order or inquire about catering. We're ready to serve your breakfast needs!"
      buttons={[
        {
          text: "Call Now: (207) 839-2802",          href: "tel:2078392802"},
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
