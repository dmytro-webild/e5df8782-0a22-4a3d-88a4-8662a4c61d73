"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Building, FileText, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Projects",
          id: "#projects",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=79m7wn"
      logoAlt="ST Roofing & Construction LLC Logo"
      brandName="ST Roofing & Construction"
      button={{
        text: "Get Your Free Inspection",
        href: "#contact",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Expert Roofing & Construction, Built to Last"
      description="Trusted by homeowners and businesses across the region. Quality craftsmanship, transparent pricing, and guaranteed results on every project."
      kpis={[
        {
          value: "25+",
          label: "Years Experience",
        },
        {
          value: "500+",
          label: "Projects Completed",
        },
        {
          value: "99%",
          label: "Customer Satisfaction",
        },
      ]}
      enableKpiAnimation={false}
      buttons={[
        {
          text: "Get Your Free Inspection",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-house-architecture-navy-roof-wooden-soffit-blue-sky_626616-509.jpg"
      imageAlt="Professional roofer working on a residential roof"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-builder-hardhat_1398-1726.jpg",
          alt: "Satisfied client profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/architect-doing-okay-sign_1149-1825.jpg",
          alt: "Happy homeowner profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-american-african-business-person_1303-2112.jpg",
          alt: "Property manager profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/worker-with-level-building-roof-house_23-2148748855.jpg",
          alt: "Commercial client profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-construction-worker_329181-2848.jpg",
          alt: "Residential client profile",
        },
      ]}
      avatarText="Join our 500+ happy clients!"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Certified Quality",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Experienced Team",
          icon: Building,
        },
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Free Estimates",
          icon: FileText,
        },
        {
          type: "text-icon",
          text: "Guaranteed Work",
          icon: Award,
        },
      ]}
      speed={40}
      showMarqueeCard={true}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="About ST Roofing & Construction"
      description="With years of dedicated service, ST Roofing & Construction LLC stands as a beacon of reliability and quality in the construction industry. Our team comprises highly skilled professionals committed to delivering superior results, ensuring every project meets the highest standards of craftsmanship and durability. We are fully licensed, insured, and dedicated to transparent practices."
      metrics={[
        {
          value: "25+",
          title: "Years in Business",
        },
        {
          value: "A+",
          title: "BBB Rating",
        },
        {
          value: "Guaranteed",
          title: "Workmanship",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/engineers-looking-drafts-construction-site_23-2147785498.jpg"
      imageAlt="ST Roofing and Construction team members on a job site"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      features={[
        {
          title: "Residential Roofing",
          description: "Protect your home with our expert residential roofing services, offering everything from new installations to complete replacements and meticulous repairs.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-roof-house-made-wooden-tiles_169016-24747.jpg",
          imageAlt: "New roof installation on a modern home",
        },
        {
          title: "Commercial Roofing",
          description: "Dependable commercial roofing solutions designed to withstand the elements and keep your business safe, secure, and operational.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-painting-car-door_23-2149714299.jpg",
          imageAlt: "Commercial flat roof repair on a large building",
        },
        {
          title: "General Construction",
          description: "Beyond roofing, we offer a wide range of general construction services, handling projects of all sizes with precision and professionalism.",
          imageSrc: "http://img.b2bpic.net/free-photo/engineer-workplace-with-blueprints-protractor-safety-helmet_1150-2277.jpg",
          imageAlt: "General construction workers on a residential site",
        },
        {
          title: "Emergency Repairs",
          description: "When unexpected damage occurs, our rapid response team is ready to provide urgent and effective emergency roofing repairs to secure your property.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-roofer-working-with-protection-helmet_23-2149343637.jpg",
          imageAlt: "Damaged roof after a storm with a tarp",
        },
      ]}
      title="Our Comprehensive Services"
      description="From minor repairs to major installations, our expert team provides a full spectrum of roofing and construction solutions tailored to your needs."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "project-1",
          name: "Residential Roof Replacement",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/long-shot-men-working-roof_23-2149343678.jpg",
          imageAlt: "Completed residential roof replacement",
        },
        {
          id: "project-2",
          name: "Commercial Building Renovation",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/streetlight_23-2148098639.jpg",
          imageAlt: "Commercial building with a newly installed roof",
        },
        {
          id: "project-3",
          name: "Full Exterior Home Makeover",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-shot-apartment-building-sunlight-daytime_181624-19251.jpg",
          imageAlt: "Residential house with new roofing and siding",
        },
        {
          id: "project-4",
          name: "Gutter & Drainage Systems",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-helmet-sitting-roof-full-shot_23-2149343712.jpg",
          imageAlt: "Installation of new gutters and drainage on a house",
        },
        {
          id: "project-5",
          name: "Historic Roof Restoration",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/roof-old-residential-building-village-museum-bucharest-romania_1268-21641.jpg",
          imageAlt: "Detailed roof repair on older shingles",
        },
        {
          id: "project-6",
          name: "New Home Framing",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/crossed-wooden-structures-workshop_23-2147945091.jpg",
          imageAlt: "Wood framing of a new residential construction",
        },
      ]}
      title="Our Recent Projects"
      description="Explore our gallery of successfully completed roofing and construction projects, showcasing our commitment to quality and attention to detail."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "May 2024",
          title: "Outstanding Roof Replacement!",
          quote: "ST Roofing & Construction replaced our entire roof, and the results are fantastic. The team was efficient, professional, and left no mess behind. Highly recommend their services!",
          tag: "Residential",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-happy-gorgeous-healthy-woman-smiling-front_176420-20859.jpg",
          avatarAlt: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-house-surrounded-by-trees-covered-snow-cloudy-sky-larvik-norway_181624-9637.jpg",
          imageAlt: "Newly replaced roof on a house",
        },
        {
          id: "2",
          name: "Michael R.",
          date: "April 2024",
          title: "Reliable Commercial Partner",
          quote: "As a property manager, I need reliability. ST Roofing & Construction consistently delivers. Their commercial roofing work is top-notch, always on time and within budget.",
          tag: "Commercial",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          avatarAlt: "Michael R.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-country-houses-construction_1385-20.jpg",
          imageAlt: "Commercial building with renovated roof",
        },
        {
          id: "3",
          name: "Emily P.",
          date: "March 2024",
          title: "Exceptional Customer Service",
          quote: "We had a tricky leak, and ST Roofing came out quickly. They identified the issue, fixed it perfectly, and were so transparent about the process. True professionals!",
          tag: "Residential",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-giving-potted-plant-her-client-greenhouse_23-2147948333.jpg",
          avatarAlt: "Emily P.",
          imageSrc: "http://img.b2bpic.net/free-photo/long-shot-man-with-helmet-sitting-roof_23-2149343711.jpg",
          imageAlt: "Residential house with repaired roof",
        },
        {
          id: "4",
          name: "David L.",
          date: "February 2024",
          title: "Quality Construction Work",
          quote: "Beyond roofing, we hired them for some general construction work. Their craftsmanship is excellent, and they truly care about the details. A pleasure to work with.",
          tag: "Construction",
          avatarSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-smiling-friendly-senior-man_1262-1729.jpg",
          avatarAlt: "David L.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-deserted-decaying-house-nature_23-2150166605.jpg",
          imageAlt: "House with new construction details",
        },
        {
          id: "5",
          name: "Jessica M.",
          date: "January 2024",
          title: "Fast and Professional Emergency Repair",
          quote: "After a sudden storm, we needed immediate roof repair. ST Roofing was on site within hours, securing our property and starting repairs. Lifesavers!",
          tag: "Emergency Service",
          avatarSrc: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-posing-gray-marble-wall_158595-6767.jpg",
          avatarAlt: "Jessica M.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-architecture-office-business-building-with-glass-window-shape_74190-6436.jpg",
          imageAlt: "Roof under emergency repair",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from homeowners and property managers who trust ST Roofing & Construction for their most important projects."
    />
  </div>

  <div id="trust-signals" data-section="trust-signals">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Licensed & Certified",
        "Fully Insured",
        "20-Year Warranty",
        "BBB Accredited",
        "GAF Certified",
        "Owens Corning Preferred",
        "Safety Compliant",
      ]}
      title="Trusted Credentials & Partners"
      description="We are proud to be fully licensed, insured, and partnered with leading industry organizations, ensuring peace of mind for every client."
      speed={30}
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Get Your Free Inspection Today"
      description="Ready to start your roofing or construction project? Contact us for a free, no-obligation inspection and a detailed quote. We're here to help!"
      inputPlaceholder="Enter your email"
      buttonText="Submit Request"
      termsText="By submitting, you agree to our privacy policy and terms of service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "About Us",
          items: [
            {
              label: "Our Company",
              href: "#about",
            },
            {
              label: "Our Team",
              href: "#about",
            },
            {
              label: "Credentials",
              href: "#trust-signals",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Residential Roofing",
              href: "#services",
            },
            {
              label: "Commercial Roofing",
              href: "#services",
            },
            {
              label: "General Construction",
              href: "#services",
            },
            {
              label: "Emergency Repairs",
              href: "#services",
            },
          ],
        },
        {
          title: "Quick Links",
          items: [
            {
              label: "Recent Projects",
              href: "#projects",
            },
            {
              label: "Client Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 ST Roofing & Construction LLC. All rights reserved."
      bottomRightText="Built with Trust and Quality"
      ariaLabel="Site footer"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
