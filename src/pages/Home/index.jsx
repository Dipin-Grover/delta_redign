import React from "react";
import HeroSection from "./HeroSection";
import AboutSection from "../About";
import IndustriesSection from "./IndustriesSection";  
import ServicesSection from "../Services";
import CertificationSection from "../Certificates";
import WorkflowSection from "../Workflow";
import LatestWorkSection from "../LatestWork";
import StatisticsSection from "../Statistics";
import LatestInsights from "../LatestInsights";
import TestimonialsSection from "../Testimonial";
import ContactSection from "../Contact";



export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <IndustriesSection />   
      <ServicesSection />
      <CertificationSection />
      <WorkflowSection />
      <LatestWorkSection />
      <StatisticsSection />
      <LatestInsights />
      <TestimonialsSection />
      <ContactSection />
      
      
      
    </>
  );
}