import { usePortfolio } from "../context/PortfolioContext";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Hackathons from "../components/Hackathons";
import Education from "../components/Education";
import Footer from "../components/Footer";

export default function Home() {
  const { data, loading, error } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-bg">
        <div className="flex items-center gap-3 font-mono text-sm text-muted">
          <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
          loading portfolio…
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen grid place-items-center bg-bg px-6 text-center">
        <div>
          <p className="font-mono text-sm text-warn mb-2">couldn't load portfolio</p>
          <p className="text-muted max-w-md">
            Something went wrong reading local data. Try clearing this site's storage and reloading.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg min-h-screen">
      <Nav name={data.profile?.name} />
      <Hero
        profile={data.profile}
        projectCount={data.projects?.length || 0}
        hackathonCount={data.hackathons?.length || 0}
      />
      <About profile={data.profile} />
      <Skills skills={data.skills} />
      <Projects projects={data.projects} />
      <Hackathons hackathons={data.hackathons} trackRecord={data.trackRecord} />
      <Education education={data.education} />
      <Footer profile={data.profile} />
    </div>
  );
}
