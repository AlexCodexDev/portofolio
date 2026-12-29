import { Box, Card, CardBody, Flex, Grid, Heading, HStack, Icon, Separator, Stack, Text } from "@chakra-ui/react";
import { Stars } from "lucide-react";
import { FaBriefcase } from "react-icons/fa";
import { IoCodeSlash, IoRocketSharp } from "react-icons/io5";

interface Props {
    projectCount: number;
}

export default function About({ projectCount }: Props) {
  const countCard = [
    { logo: <FaBriefcase size="40px" color="var(--text-primary)" />, counter: "4+", label: "Years Experience" },
    { logo: <IoRocketSharp size="40px" color="var(--text-primary)" />, counter: `${projectCount > 10 ? "10+" : projectCount}`, label: "Project Builds" },
    { logo: <IoCodeSlash size="40px" color="var(--text-primary)" />, counter: "10+", label: "Technologies Used" },
  ];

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
            <Box flex={{ base: "", lg: 1.5 }}>
              <Grid
                templateColumns="repeat(2, 1fr)" gap={4}
              >
                {countCard.map((item, index) => (
                  <Card.Root
                      key={index}
                      bgColor="var(--bg-secondary)"
                      borderColor="var(--bg-secondary)"
                  >
                      <CardBody>
                          <HStack gapX={8}>
                            <Box
                              backgroundColor="var(--btn-primary)"
                              p={3}
                              rounded="full"
                            >
                              {item.logo}
                            </Box>
                            <Stack direction="column">
                                <Heading fontSize="30px" margin={0}>{item.counter}</Heading>
                                <Text color="var(--text-primary)" margin={0}>
                                    {item.label}
                                </Text>
                            </Stack>
                          </HStack>
                      </CardBody>
                  </Card.Root>
                ))}
              </Grid>
            </Box>
            <Stack flex={{ base: "", lg: 2 }} gapY={4}>
              <Heading
                fontWeight="bold"
              >
                Bridging IT Support and Software Development
              </Heading>
              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                I am an Informatics Engineering student at Widya Dharma University Pontianak with a strong passion for information technology, particularly in IT support, infrastructure management, and software development.
              </Text>

              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                Currently working as an IT Support professional, I focus on maintaining IT systems, ensuring hardware and network reliability, and providing technical assistance to support daily business operations.
                My responsibilities include troubleshooting hardware and software issues, diagnosing network connectivity problems, performing system maintenance, configuring devices, and assisting users with technical challenges.
                I also have a solid understanding of network infrastructure, operating systems, and server environments, enabling me to approach technical problems systematically and develop effective solutions.
              </Text>

              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                Beyond IT Support, I am also passionate about software development, with hands-on experience building web-based applications. My experience covers various stages of development, from planning and system design
                to frontend and backend implementation, database integration, deployment, and application maintenance. I enjoy turning ideas and requirements into functional applications that address practical, real-world needs.
              </Text>

              <Text fontSize={{ base: "md", lg: "lg" }} textAlign="justify">
                Combining IT Support and software development has given me a broader perspective on technology, allowing me to understand both how systems operate and how new solutions are built. I value analytical thinking,
                problem-solving, collaboration, and adaptability, and I am continuously motivated to explore new technologies, strengthen my technical skills, and grow professionally in the IT field.
              </Text>
            </Stack>
          </Stack>
        </Flex>
    </>
  )
}
