import React from "react";
import { Box, HStack, VStack, Image, Heading, Text, Link } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Link as RouterLink } from "react-router-dom";

const Card = ({ title, description, imageSrc, url, status, programmingLanguage, demo}) => {
  const color = status === "In Progress" ? "#fbbf24" : status === "Completed" ? "green.400" : "gray.400";
  // White badge text needs at least 4.5:1 contrast on each of these
  const colorMap = {
      "JavaScript": "yellow.700",
      "Python": "blue.600",
      "Ruby on Rails": "red.600",
      "Java": "orange.700",
      "C++": "purple.600",
      "React": "cyan.800",
      "N/A": "gray.600"
    };
  const plColor = colorMap[programmingLanguage] || "gray.600";
  return (
    <Box
      borderRadius="lg"
      overflow="hidden"
      boxShadow="lg"
      bg="white"
      p={5}
      _hover={{ transform: "scale(1.05)", transition: "transform 0.2s" }}
    >
      <VStack align="start" spacing={4}>
        <Image src={imageSrc} alt="" borderRadius="md" />
        <Heading style={{ color: "black" }} as="h3" size="lg">{title}</Heading>
        {/*<Box
          borderRadius="lg"
          overflow="hidden"
          boxShadow="sm"
          bg={color}
          p={1.5}>{status}
        </Box>*/}
        <Box
          borderRadius="lg"
          overflow="hidden"
          boxShadow="sm"
          bg={plColor}
          color="white"
          p={2}>{programmingLanguage}
        </Box>
        <Text color="gray.600" fontSize="md">{description}</Text>
        <HStack spacing={4}>
          {url && (
            <Link
              href={url}
              isExternal
              aria-label={`${title} code base (opens in a new tab)`}
              color="teal.700"
              fontWeight="semibold"
            >
              Code Base <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          )}
          {demo && (
            <Link
              as={RouterLink}
              to={`/demo?id=${encodeURIComponent(demo)}`}
              aria-label={`${title} demo`}
              color="teal.700"
              fontWeight="semibold"
            >
              Demo <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          )}
        </HStack>
      </VStack>
    </Box>
  );
};

export default Card;

