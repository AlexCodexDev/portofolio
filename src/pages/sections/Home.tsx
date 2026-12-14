import { Box, Button, Flex, Heading, HStack, Image, Link, Stack, Text, VStack } from "@chakra-ui/react";
import { ArrowRightIcon, StarsIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import { MdOutlineWork } from "react-icons/md";
import logo from "../../assets/alexcodex.svg";
import { TbTipJar } from "react-icons/tb";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  return (
    <>
        <Flex
          id="home"
          scrollMarginTop="100px"
          w="100%"
          direction={{ base: "column-reverse", lg: "row" }}
          justify="space-between"
          align="center"
          pt={{ base: "100px", lg: "80px" }}
          px={{ base: 6, md: 12, lg: 20, xl: 32 }}
          gap={{ base: 12, lg: 0 }}
        >
          <Flex
            flex="1"
            justify="center"
            textAlign={{ base: "center", lg: "left" }}
          >
            <Stack gapY={8}>
              <Stack gap={4}>
                <Heading
                  fontSize={{ base: "2xl", lg: "3xl" }}
                  margin="0"
                  fontWeight="bold"
                >
                  Hi, I'm
                </Heading>
                <Heading
                  fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
                  margin="0"
                  lineHeight="1"
                  fontWeight="bold"
                  bgGradient="to-r"
                  gradientFrom="var(--btn-primary)"
                  gradientTo="var(--text-primary)"
                  bgClip="text"
                >
                  ALEXCODEX
                </Heading>
                <VStack gapY={1} align="flex-start">
                  <Box>
                    <HStack gapX={2}>
                      <StarsIcon color="var(--btn-primary)" size="15px" />
                      <Text color="var(--text-primary)">Full Stack Developer</Text>
                    </HStack>
                  </Box>
                  <Box>
                    <HStack gapX={2}>
                      <StarsIcon color="var(--btn-primary)" size="15px" />
                      <Text color="var(--text-primary)">IT Support</Text>
                    </HStack>
                  </Box>
                </VStack>
                <Text>I build modern web applications focused on performance, scalability and great user experiences.</Text>
                <VStack
                  align={{ base: "center", lg: "start" }}
                >
                  <HStack align="center">
                    <MdOutlineWork />
                    <Text>
                      Available for freelance
                    </Text>
                  </HStack>
                  <HStack align="center">
                    <IoLocationSharp />
                    <Text>
                      West Kalimantan, Indonesia
                    </Text>
                  </HStack>
                </VStack>
              </Stack>
              <Stack>
                <Box>
                  <Stack
                    direction={{ base: "column", sm: "row" }}
                    w={{ base: "100%", sm: "auto" }}
                  >
                    <Button
                      onClick={() => scrollToSection("projects")}
                      w={{ base: "100%", sm: "auto" }}
                      backgroundColor="var(--btn-primary)"
                      _hover={{
                        backgroundColor: "var(--btn-primary-hover)"
                      }}
                    >
                      <Text color="var(--bg-primary)">View My Project</Text>
                      <ArrowRightIcon color="var(--bg-primary)" />
                    </Button>
                    <Button
                      onClick={() => scrollToSection("contact")}
                      w={{ base: "100%", sm: "auto" }}
                      variant="outline"
                      borderColor="var(--btn-primary)"
                      _hover={{
                        backgroundColor: "var(--bg-secondary)"
                      }}
                    >
                      <Text color="var(--text-primary)">Contact Me</Text>
                      <ArrowRightIcon color="var(--text-primary)" />
                    </Button>
                  </Stack>
                </Box>
                <Box>
                  <Stack
                    direction="row"
                    align="center"
                    justify={{ base: "center", lg: "start" }}
                    gap={2}
                  >
                    <Text
                      color="var(--btn-primary)"
                      fontSize={17}
                      fontWeight="semibold"
                    >
                      Building
                    </Text>
                    <Box w="1.5" h="1.5" rounded="full" bgColor="var(--btn-primary)"></Box>
                    <Text
                      color="var(--btn-primary)"
                      fontSize={17}
                      fontWeight="semibold"
                    >
                      Supporting
                    </Text>
                    <Box w="1.5" h="1.5" rounded="full" bgColor="var(--btn-primary)"></Box>
                    <Text
                      color="var(--btn-primary)"
                      fontSize={17}
                      fontWeight="semibold"
                    >
                      Creating
                    </Text>
                    {/* <Text color="var(--text-primary)">Follow Me</Text>
                    <Box>
                      <HStack gapX={2}>
                        <Link
                          href="https://github.com/AlexCodexDev"
                          target="_blank"
                        >
                          <Box
                            backgroundColor="var(--text-primary)"
                            color="var(--bg-primary)"
                            borderRadius="full"
                            padding="4px"
                          >
                            <FaGithub size="20px" />
                          </Box>
                        </Link>
                        <Link
                          href="https://www.linkedin.com/in/alex-codex-7abbb7406/"
                          target="_blank"
                        >
                          <Box
                            backgroundColor="var(--text-primary)"
                            color="var(--bg-primary)"
                            borderRadius="full"
                            padding="4px"
                          >
                            <FaLinkedin size="20px" />
                          </Box>
                        </Link>
                        <Link>
                          <Box
                            backgroundColor="var(--text-primary)"
                            color="var(--bg-primary)"
                            borderRadius="full"
                            padding="4px"
                          >
                            <FaSquareInstagram size="20px" />
                          </Box>
                        </Link>
                      </HStack>
                    </Box> */}
                  </Stack>
                </Box>
              </Stack>
            </Stack>
          </Flex>
          <Box
            flex="1"
          >
            <Image
              src={logo}
              w={{ base: "55%", md: "40%", lg: "100%" }}
              mx="auto"
              alt="Profile"
            />
          </Box>
        </Flex>
    </>
  )
}
