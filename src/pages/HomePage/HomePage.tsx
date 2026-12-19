import * as S from "./HomePage.styles";
import AboutSection from "../../components/home/about/AboutSection";

import ExecutiveSection from "../../components/home/executive/ExecutiveSection";
import HeroSection from "../../components/home/hero/HeroSection";
import ProjectSection from "../../components/home/project/ProjectSection";
import RuleSection from "../../components/home/rule/RuleSection";
import Footer from "../../components/common/footer/Footer";
import { useHomeContent } from "../../hooks/useHomeContent";
import HomeChapters from "./HomeChapters";

export default function HomePage() {
  const { clubIntros, showcase, projects, projectsLoading, projectsError } = useHomeContent();

  return (
    <S.Page id="home-content">
      <HomeChapters />
      <HeroSection />
      <AboutSection banners={clubIntros} />
      <ProjectSection
        showcase={showcase}
        projects={projects}
        isLoading={projectsLoading}
        hasError={projectsError}
      />
      <ExecutiveSection />
      <RuleSection />
      <div id="home-content-end"><Footer /></div>
    </S.Page>
  );
}
