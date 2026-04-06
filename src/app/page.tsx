"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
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
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Tea Villa Cafe"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="Where Every Sip Feels Like Home"
      description="Mumbai’s favourite cozy café experience near Juhu — loved for handcrafted beverages, indulgent waffles, pizzas, and a chic ambience perfect for conversations, dates, and work breaks."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:07700936368",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/stylish-young-woman-using-digital-tablet-restaurant-table_23-2147936094.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-long-hair-cup-hands_23-2147611566.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-drinking-iced-coffee_23-2149624097.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-asian-barista-girl-giving-takeaway-coffee-cup-prepare-takeout-order-guest-cafe-wearing_1258-138306.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-young-woman-sitting-cafe-holding-takeaway-coffee-cup_23-2148148111.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5061.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Loved by 3,700+ happy visitors"
      marqueeItems={[
        {
          type: "text",
          text: "Freshly Roasted Coffee",
        },
        {
          type: "text",
          text: "Indulgent Nutella Waffles",
        },
        {
          type: "text",
          text: "Artisan Gourmet Pizzas",
        },
        {
          type: "text",
          text: "Signature Loose Leaf Teas",
        },
        {
          type: "text",
          text: "Late Night Comforts",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="A Café Experience Built Around Comfort & Taste"
      description={[
        "Tea Villa Café Juhu brings together warm hospitality, modern interiors, handcrafted beverages, and comfort food in one unforgettable experience.",
        "Whether it’s a coffee date, solo work session, or a relaxed evening with friends, every corner is designed to make you feel comfortable and welcomed.",
        "Loved by locals for its cozy vibe, chic interiors, and must-try signature tea & waffles.",
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Cappuccino",
          price: "₹199",
          imageSrc: "http://img.b2bpic.net/free-photo/barista-preparing-beverage_23-2149458090.jpg",
        },
        {
          id: "p2",
          name: "Nutella Waffle",
          price: "₹299",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-delicious-waffles-with-chocolate-dip-white-table_181624-35642.jpg",
        },
        {
          id: "p3",
          name: "Special TJV Tea",
          price: "₹189",
          imageSrc: "http://img.b2bpic.net/free-photo/dried-herbs-white-teapot-with-tea-wooden-table_23-2148091963.jpg",
        },
        {
          id: "p4",
          name: "Farmhouse Pizza",
          price: "₹399",
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-arugula-pizza_23-2148574289.jpg",
        },
        {
          id: "p5",
          name: "Loaded Sandwiches",
          price: "₹249",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-sandwich-plate_1150-6601.jpg",
        },
        {
          id: "p6",
          name: "Signature Pastry",
          price: "₹149",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-croissant-plate-covered-chocolate-cafe_181624-59156.jpg",
        },
      ]}
      title="Our Most Loved Picks"
      description="Handcrafted perfection in every bite and sip."
    />
  </div>

  <div id="why" data-section="why">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Ambience",
          title: "Cozy Premium Ambience",
          items: [
            "Modern interiors",
            "Warm lighting",
            "Stylish seating",
          ],
        },
        {
          id: "f2",
          label: "Vibe",
          title: "Perfect for Every Mood",
          items: [
            "Dates",
            "Work sessions",
            "Casual hangouts",
          ],
        },
        {
          id: "f3",
          label: "Trust",
          title: "Loved by Thousands",
          items: [
            "3,700+ reviews",
            "Customer favorite",
            "Highly rated",
          ],
        },
        {
          id: "f4",
          label: "Time",
          title: "Late Night Comfort",
          items: [
            "Open till midnight",
            "Late evening cravings",
            "Midnight snacks",
          ],
        },
      ]}
      title="Why Juhu Loves Tea Villa"
      description="We don't just serve food; we serve experiences."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Anjali Mehta",
          role: "Food Blogger",
          testimonial: "Decor, menu, price, food, atmosphere, crowd — all amazing.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-long-hair-cup-hands_23-2147611566.jpg",
        },
        {
          id: "t2",
          name: "Rahul Sharma",
          role: "Architect",
          testimonial: "Cute and chic café, great ambience. Sandwiches and coffee are a must try.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinking-iced-coffee_23-2149624097.jpg",
        },
        {
          id: "t3",
          name: "Priya Singh",
          role: "Designer",
          testimonial: "Perfect modern cozy vibe with comfortable seating.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-asian-barista-girl-giving-takeaway-coffee-cup-prepare-takeout-order-guest-cafe-wearing_1258-138306.jpg",
        },
        {
          id: "t4",
          name: "Vikram Desai",
          role: "Student",
          testimonial: "The best waffle spot in Juhu, period.",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-sitting-cafe-holding-takeaway-coffee-cup_23-2148148111.jpg",
        },
        {
          id: "t5",
          name: "Sneha Iyer",
          role: "Teacher",
          testimonial: "Truly a cozy retreat for evenings.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5061.jpg",
        },
      ]}
      title="Loved by Our Guests"
      description="Don't take our word for it — hear what our regular visitors say."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={false}
      features={[
        {
          id: "g1",
          label: "Gallery",
          title: "Atmosphere",
          items: [
            "Warm Lighting",
            "Cozy Corners",
            "Artistic Decor",
          ],
        },
        {
          id: "g2",
          label: "Gallery",
          title: "Interior",
          items: [
            "Stylish Seating",
            "Modern Bar",
            "Relaxed Zones",
          ],
        },
        {
          id: "g3",
          label: "Gallery",
          title: "Night Life",
          items: [
            "Evening Glow",
            "Juhu Vibe",
            "Late Night Treats",
          ],
        },
      ]}
      title="The Tea Villa Aesthetic"
      description="A visual tour of your favorite hangout spot."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Reserve Your Spot"
      title="Visit Us Today"
      description="Tea Villa Cafe, Juhu\nNear ISKCON Temple, Mumbai\nOpen Daily: 8 AM – 12 AM"
      buttons={[
        {
          text: "Reserve Now",
          href: "#",
        },
        {
          text: "Get Directions",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
        {
          title: "Visit",
          items: [
            {
              label: "Directions",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Tea Villa Cafe"
      copyrightText="© 2025 Tea Villa Cafe Juhu. All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
