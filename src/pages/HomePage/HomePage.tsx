import { useLayoutEffect } from "react";
import * as S from "./HomePage.styles";
import AboutSection from "../../components/home/about/AboutSection";
import ActivitySection from "../../components/home/activity/ActivitySection";
import HeroSection from "../../components/home/hero/HeroSection";
import InstagramSection from "../../components/home/instagram/InstagramSection";
import ProjectSection from "../../components/home/project/ProjectSection";
import RecruitmentSection from "../../components/home/recruitment/RecruitmentSection";
import Footer from "../../components/common/footer/Footer";
import { useHomeContent } from "../../hooks/useHomeContent";
import HomeChapters from "./HomeChapters";

export default function HomePage() {
  const { clubIntros, showcase, projectsLoading, projectsError } = useHomeContent();

  // Loading the project list changes the position of sections below it.
  useLayoutEffect(() => {
    if (projectsLoading) return;
    const fragment = window.location.hash.slice(1);
    if (fragment) document.getElementById(fragment)?.scrollIntoView();
  }, [projectsLoading]);

  return (
    <S.Page id="home-content">
      <HomeChapters />
      <HeroSection />
      <AboutSection banners={clubIntros} />
      <ProjectSection
        showcase={showcase}
        isLoading={projectsLoading}
        hasError={projectsError}
      />
      <ActivitySection />
      <InstagramSection />
      <RecruitmentSection />
      <div id="home-content-end"><Footer /></div>
    </S.Page>
  );
}
