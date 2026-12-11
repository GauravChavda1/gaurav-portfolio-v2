import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Gaurav Chavda — Flutter Developer",
    url: "https://gauravchavda.in",
    mainEntity: {
      "@type": "Person",
      name: "Gaurav Chavda",
      jobTitle: "Flutter Developer",
      description: "Flutter Developer in Ahmedabad with 4+ years of experience building Android and iOS applications.",
      url: "https://gauravchavda.in",
      image: "https://gauravchavda.in/images/gaurav-chavda-portrait.webp",
      email: "gauravchavda3430@gmail.com",
      telephone: "+919904525377",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/gauravchavda",
        "https://github.com/GauravChavda1",
      ],
      knowsAbout: [
        "Flutter", "Dart", "Firebase", "Mobile Development",
        "MVVM", "BLoC", "GetX", "REST APIs", "WebSockets",
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Gaurav Chavda Portfolio",
    url: "https://gauravchavda.in",
    description: "Portfolio of Gaurav Chavda, a Flutter Developer in Ahmedabad.",
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
