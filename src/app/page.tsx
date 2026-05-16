"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Coffee, Heart, MapPin, Users, Wifi } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Experience",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Connect",
          id: "contact",
        },
      ]}
      brandName="ConKafecito"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="ConKafecito: Where Great Conversations Begin"
      description="Artisanal coffee, fresh pastries, and a thoughtfully designed space to work, connect, and linger. Every detail matters—from the aroma of espresso to the comfort of each table."
      buttons={[
        {
          text: "Discover the Experience",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/peaceful-evening_1098-13993.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/coffee-cup-table-defocused-cafeteria-background_23-2148209222.jpg",
          alt: "Coffee cup on table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/coffee-cup-with-blurred-background_23-2148164926.jpg",
          alt: "Coffee cup with blurred background",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-arrangement-with-hot-chocolate-mug-biscuits_23-2148350192.jpg",
          alt: "Hot chocolate mug and biscuits",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-cups-coffee-with-milk_23-2148337174.jpg",
          alt: "Cups of coffee with milk",
        },
        {
          src: "http://img.b2bpic.net/free-photo/great-coffee-is-only-this-place_329181-2889.jpg",
          alt: "Great coffee in this place",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Artisanal Roasts",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/coffee-cup_74190-1507.jpg",
          alt: "Coffee cup",
        },
        {
          type: "text",
          text: "Locally Sourced",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/high-angle-cup-with-delicious-coffee-table_23-2149703757.jpg",
          alt: "High angle coffee",
        },
        {
          type: "text",
          text: "Mérida Heritage",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Crafted for Every Moment"
      metrics={[
        {
          icon: Coffee,
          label: "Artisanal Roasts",
          value: "15+",
        },
        {
          icon: Wifi,
          label: "Fast Reliable WiFi",
          value: "500 Mbps",
        },
        {
          icon: Heart,
          label: "Happy Connections",
          value: "1000+",
        },
        {
          icon: Users,
          label: "Community Members",
          value: "200+",
        },
        {
          icon: MapPin,
          label: "Local Spots",
          value: "2",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "Bakery",
          name: "Classic Croissant",
          price: "$3.50",
          rating: 5,
          reviewCount: "128",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-cinnamon-raisins-rolls-wooden-table_23-2148648814.jpg?_wi=1",
        },
        {
          id: "2",
          brand: "Bakery",
          name: "Chocolate Muffin",
          price: "$4.00",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-dessert-tea_23-2148322163.jpg",
        },
        {
          id: "3",
          brand: "Bakery",
          name: "Almond Danish",
          price: "$4.50",
          rating: 5,
          reviewCount: "72",
          imageSrc: "http://img.b2bpic.net/free-photo/muffins-cooling-rack_23-2147906752.jpg",
        },
        {
          id: "4",
          brand: "Bakery",
          name: "Blueberry Scone",
          price: "$3.75",
          rating: 4,
          reviewCount: "64",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-strawberry-pie-with-cup-tea-waffles-pink_140725-78409.jpg",
        },
        {
          id: "5",
          brand: "Bakery",
          name: "Cinnamon Roll",
          price: "$4.25",
          rating: 5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-leopard-bread-kitchen_181624-58763.jpg",
        },
        {
          id: "6",
          brand: "Bakery",
          name: "Lemon Tart",
          price: "$5.00",
          rating: 5,
          reviewCount: "48",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-sweet-homemade-desserts_140725-114597.jpg",
        },
      ]}
      title="Fresh Pastries & Brews"
      description="Indulge in our daily selection of artisan pastries designed to perfectly complement our house-roasted coffee."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Quiet Zones",
          description: "Dedicated areas perfect for focused remote work and deep study.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/colorful-shot-modern-light-blue-sofa-white-wooden-table_181624-27906.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-woman-working-with-laptop_23-2149429342.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/peaceful-evening_1098-13993.jpg?_wi=2",
          imageAlt: "modern café seating interior design",
        },
        {
          title: "Social Spaces",
          description: "Open tables that encourage connection and meaningful dialogue.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-working-home-night_23-2149090975.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/red-chair-table-cafe_1339-8016.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-green-cup-with-coffee-female-hands_169016-23917.jpg?_wi=1",
          imageAlt: "modern café seating interior design",
        },
        {
          title: "Outdoor Terrace",
          description: "Relax in our breezy terrace, reflecting the spirit of Mérida.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-working-laptop_23-2150491878.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-dosa-assortment_23-2149086041.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-cinnamon-raisins-rolls-wooden-table_23-2148648814.jpg?_wi=2",
          imageAlt: "modern café seating interior design",
        },
      ]}
      showStepNumbers={false}
      title="A Space Designed for You"
      description="From quiet corners for deep work to spacious tables for gathering friends, ConKafecito offers the perfect environment."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      members={[
        {
          id: "t1",
          name: "Elena R.",
          role: "Head Barista",
          description: "Coffee specialist with 10 years of craft expertise.",
          imageSrc: "http://img.b2bpic.net/free-photo/small-business-owner-drinking-coffee_23-2149458139.jpg",
        },
        {
          id: "t2",
          name: "Javier M.",
          role: "Cafe Manager",
          description: "Ensures every guest feels at home at ConKafecito.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-bearded-male-enjoying-coffee_23-2148673396.jpg",
        },
        {
          id: "t3",
          name: "Sofia G.",
          role: "Roast Master",
          description: "Dedicated to sourcing and roasting the finest beans.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-bearded-coffee-seller-pouring-coffee-shop_613910-443.jpg",
        },
        {
          id: "t4",
          name: "Diego L.",
          role: "Customer Experience",
          description: "Crafting the perfect atmosphere for every guest.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-cup-coffee_107420-12304.jpg",
        },
      ]}
      title="Meet Our Baristas"
      description="The passionate individuals behind every perfect cup and smile."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Perfect for Work",
          quote: "I spend hours here working; the atmosphere is unmatched.",
          name: "Sarah J.",
          role: "Remote Dev",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-steps-holding-scarf_23-2147910848.jpg",
        },
        {
          id: "2",
          title: "Daily Ritual",
          quote: "My favorite part of the day is my morning coffee here.",
          name: "Michael B.",
          role: "Student",
          imageSrc: "http://img.b2bpic.net/free-photo/person-using-nfc-technology-pay-restaurant_23-2150039452.jpg",
        },
        {
          id: "3",
          title: "Great Vibe",
          quote: "The interior is stunning and the coffee is even better.",
          name: "Emily R.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104611.jpg",
        },
        {
          id: "4",
          title: "Warm Welcome",
          quote: "The team feels like family. Always smiling.",
          name: "David K.",
          role: "Local Regular",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5062.jpg",
        },
        {
          id: "5",
          title: "Inspirational",
          quote: "Best place in Mérida for a coffee and quiet contemplation.",
          name: "Sofia L.",
          role: "Freelancer",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-cup-coffee_107420-12309.jpg",
        },
      ]}
      title="Community Love"
      description="See why our guests choose ConKafecito as their daily sanctuary."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      title="Coffee Insights"
      description="Stories from our roastery and community to your morning routine."
      blogs={[
        {
          id: "b1",
          category: "Coffee",
          title: "The Art of Roasting",
          excerpt: "How we select and roast our beans for peak flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-green-cup-with-coffee-female-hands_169016-23917.jpg?_wi=2",
          authorName: "Elena R.",
          authorAvatar: "http://img.b2bpic.net/free-photo/high-angle-male-preparing-coffee_23-2148366569.jpg",
          date: "Oct 12, 2023",
        },
        {
          id: "b2",
          category: "Mérida",
          title: "Coffee Culture in Mérida",
          excerpt: "A look at the growing coffee scene in our city.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-fresh-aroma-drinking-relax_53876-23420.jpg",
          authorName: "Javier M.",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-elegant-mature-man-looking-away_23-2148673398.jpg",
          date: "Oct 10, 2023",
        },
        {
          id: "b3",
          category: "Lifestyle",
          title: "Finding Focus",
          excerpt: "Tips on productive workspace environments for work.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-tea-set-table-with-chairs_181624-5522.jpg",
          authorName: "Sofia G.",
          authorAvatar: "http://img.b2bpic.net/free-photo/side-view-business-owner-making-coffee_23-2149434545.jpg",
          date: "Oct 05, 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Join the Community"
      title="Stay Updated"
      description="Sign up for updates on new seasonal blends, events, and exclusive community gatherings."
      imageSrc="http://img.b2bpic.net/free-photo/woman-yellow-top-long-skirt-sitting-drinking-coffee-cafe-terrace-looking-thoughtful-daytime_176474-4902.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="ConKafecito"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
