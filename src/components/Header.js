import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack, Link } from "@chakra-ui/react";

const socials = [
  {
    label: "Email Isaac Van Horn",
    icon: faEnvelope,
    url: "mailto:contact@isaacvanhorn.com",
  },
  {
    label: "GitHub profile (opens in a new tab)",
    isExternal: true,
    icon: faGithub,
    url: "https://github.com/isaac-vh1",
  },
  {
    label: "LinkedIn profile (opens in a new tab)",
    isExternal: true,
    icon: faLinkedin,
    url: "https://www.linkedin.com/in/isaacvanhorn/",
  }
];

const Header = () => {
  const [showHeader, setShowHeader] = useState(true);
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > prevScrollY.current) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      prevScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Box
      as="header"
      // Bring the header back when a keyboard user tabs into it while it is hidden
      onFocus={() => setShowHeader(true)}
      position="fixed"
      top={0}
      left={0}
      right={0}
      transform={showHeader ? "translateY(0)" : "translateY(-200px)"}
      transition="transform 0.3s ease-in-out"
      backgroundColor="#18181b"
      zIndex={1000}
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={{ base: 6, md: 16 }}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav aria-label="Contact and social">
            <HStack spacing={6}>
              {socials.map((social) => (
                <Link
                  key={social.url}
                  href={social.url}
                  isExternal={social.isExternal}
                  aria-label={social.label}
                  p={1}
                >
                  <FontAwesomeIcon icon={social.icon} size="lg" />
                </Link>
              ))}
            </HStack>
          </nav>

          <nav aria-label="Page sections">
            <HStack spacing={8}>
              <Link
                href="#projects-section"
                _hover={{ textDecoration: "none" }}
                color="white"
              >
                Projects
              </Link>
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};

export default Header;