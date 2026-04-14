import Nav from "@/components/Nav";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import TypedTitle from "@/components/TypedTitle";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-8 pb-16">
      <Nav />

      {/* Hero */}
      <section id="about" className="mb-20">
        <TypedTitle />
        <h1 className="text-5xl font-bold leading-tight tracking-tight mb-3">
          Anh Chau
        </h1>
        <p className="text-base text-gray-600 max-w-md leading-relaxed">
          Building robust data pipelines and scalable systems. Previously at
          Atlassian and the Applied AI Institute. Based in Melbourne, AU.
        </p>
        <p className="text-base text-gray-600 max-w-md leading-relaxed">
          Currently goofing around with Riftbound.
        </p>
      </section>

      <Timeline />
      <Projects />
      <Footer />
    </main>
  );
}
