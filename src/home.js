import { ChakraProvider } from "@chakra-ui/react";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactMeSection from "./components/ContactMeSection";
import Footer from "./components/Footer";
import { AlertProvider } from "./context/alertContext";
import Alert from "./components/Alert";
import usePageTitle from "./hooks/usePageTitle";

function Home() {
  usePageTitle("Software Developer Portfolio");

  return (
    <ChakraProvider>
      <AlertProvider>
        <Header />
        <main id="main-content" tabIndex={-1}>
          <LandingSection />
          <ProjectsSection />
        </main>
        <Footer />
        <Alert />
      </AlertProvider>
    </ChakraProvider>
  );
}

export default Home;