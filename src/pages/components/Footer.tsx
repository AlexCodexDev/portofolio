import { Box, Flex, Heading, HStack, Link, Separator, Stack, Text } from "@chakra-ui/react";
import { ArrowUp, Minus } from "lucide-react";

export default function Footer() {
  return (
    <>
        <Flex
          as="footer"
          w="100%"
          px={{ base: 5, lg: 16 }}
          mb={6}
          justifyContent="between"
          align="center"
          flexWrap="wrap"
        >
          <Stack
            direction="column"
            w="100%"
            separator={<Separator />}
            gapY={2}
          >
            <Flex
              justifyContent="space-between"
            >
              <Box>
                <Heading
                  fontSize="xl"
                  fontWeight="bold" 
                  bgGradient="to-r"
                  gradientFrom="var(--btn-primary)"
                  gradientTo="var(--text-primary)"
                  bgClip="text"
                >
                  <HStack>
                    Alexander <Minus color="var(--text-primary)" /> AlexCodex
                  </HStack>
                </Heading>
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
              </Box>
                
              <Link
                href="#home"
                color="var(--bg-primary)"
                backgroundColor="var(--btn-primary)"
                px={4}
                rounded="md"
                textDecoration="none"
              >
                Back to Top <ArrowUp />
              </Link>
            </Flex>

            <Flex
              justifyContent="space-between"
            >
              <Text>
                &copy; 2026 Alexander (AlexCodex). All rights reserved.
              </Text>
              <Text>Designed & Developed With Passion.</Text>
            </Flex>
          </Stack>
        </Flex>
    </>
  )
}
