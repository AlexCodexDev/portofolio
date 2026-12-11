import { Box, Flex, Heading, HStack, Icon, Image, Separator, Stack, Text } from "@chakra-ui/react";
import logo from "../../assets/alegpng.svg";
import { Stars } from "lucide-react";

export default function About() {
  return (
    <>
        <Flex
          id="about"
          scrollMarginTop="100px"
          justify="center"
          align="center"
          direction="column"
          backgroundColor="var(--bg-primary)"
          py={8}
          px={{ base: 6, md: 12, lg: 20, xl: 32 }}
        >
          <Heading
            fontSize={{ base: "2xl", lg: "3xl" }}
            fontWeight="bold"
            bgGradient="to-b"
            gradientFrom="var(--btn-primary)"
            gradientTo="var(--text-primary)"
            bgClip="text"
          >
            About Me
          <HStack>
            <Separator
              flex="1"
              variant="solid"
              borderColor="var(--btn-primary)"
            />
            <Icon size={{ base: "sm", lg: "md" }}>
              <Stars
                color="var(--btn-primary)"
              />
            </Icon>
            <Separator
              flex="1"
              variant="solid"
              borderColor="var(--btn-primary)"
            />
          </HStack>
          </Heading>
          <Stack direction={{ base: "column", lg: "row" }} gap={{ base: 6, lg: 10 }} marginTop={{ base: "", lg: "16px" }}>
            <Box flex={{ base: "", lg: 1 }}>
              <Image
                src={logo}
                w="100%"
              />
            </Box>
            <Stack flex={{ base: "", lg: 2 }} gapY={4}>
              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                I am an Informatics Engineering student at Widya Dharma University Pontianak with a strong interest in information technology, particularly in IT support, infrastructure management, and software development. I currently work as an IT Support professional,
                where I am involved in maintaining IT systems, ensuring hardware and network reliability, and providing technical assistance to support daily business operations. My experience in IT Support includes troubleshooting hardware and software issues,
                diagnosing network connectivity problems, performing system maintenance, configuring devices, and assisting users in resolving technical difficulties. I also have an understanding of network infrastructure, operating systems, and server environments,
                allowing me to approach technical problems systematically and identify effective solutions.
              </Text>

              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                Alongside my IT Support responsibilities, I have a strong interest in software development and hands-on experience in building web-based applications. My experience covers the development process from initial planning and system design to frontend and backend implementation,
                database integration, deployment, and application maintenance. I enjoy transforming ideas and requirements into functional applications that provide practical solutions to real-world problems. Working across both IT support and software development has helped me
                develop a broader understanding of technology, from maintaining existing systems to creating new solutions. I value analytical thinking, problem-solving, collaboration, and adaptability, and I am continuously motivated to learn new technologies,
                improve my technical capabilities, and grow as an IT professional.
              </Text>
            </Stack>
          </Stack>
        </Flex>
    </>
  )
}
