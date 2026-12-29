import { Box, Button, Flex, Heading, HStack, Image, Stack, Text, VStack } from "@chakra-ui/react";
import { ArrowRightIcon, StarsIcon } from "lucide-react";
import { IoLocationSharp } from "react-icons/io5";
import { MdOutlineWork } from "react-icons/md";
import logo from "../../assets/alegpng.svg";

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
          px={{ base: 6, md: 12, lg: 20, xl: 44 }}
          gap={{ base: 12, lg: 0 }}
        >
          <Flex
            flex="1"
            justify="center"
            textAlign={{ base: "center", lg: "left" }}
          >
            <Stack
              gapY={8}
              width="90%"
            >
              <Stack gap={4}>
                <VStack
                  alignItems="start"
                  gap={1}
                >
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
                    ALEXANDER
                  </Heading>
                  <Text>Also known as AlexCodex.</Text>
                </VStack>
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
                <Text>I support, maintain, and troubleshoot IT systems while building modern web applications focused on reliability, performance, and great user experiences.</Text>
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
                      fontSize={14}
                      fontWeight="semibold"
                    >
                      Building
                    </Text>
                    <Box w="1" h="1" rounded="full" bgColor="var(--btn-primary)"></Box>
                    <Text
                      color="var(--btn-primary)"
                      fontSize={14}
                      fontWeight="semibold"
                    >
                      Supporting
                    </Text>
                    <Box w="1" h="1" rounded="full" bgColor="var(--btn-primary)"></Box>
                    <Text
                      color="var(--btn-primary)"
                      fontSize={14}
                      fontWeight="semibold"
                    >
                      Creating
                    </Text>
                  </Stack>
                </Box>
              </Stack>
            </Stack>
          </Flex>
          <Box
            flex="1"
            display="flex"
            justifyContent="center"
          >
            <Box
              position="relative"
              w="860px"
              h="860px"
              bgImage={`
                linear-gradient(
                  to bottom,
                  rgba(141, 158, 255, 1),
                  rgba(4, 8, 26, 0),
                  transparent 100%
                );
              `}
              rounded="full"
            >
              <Box
                position="absolute"
              >
                <Image
                  src={logo}
                  w={{ base: "55%", md: "40%", lg: "100%" }}
                  mx="auto"
                  alt="Profile"
                />
              </Box>
            </Box>
          </Box>
        </Flex>
    </>
  )
}
