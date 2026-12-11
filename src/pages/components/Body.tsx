import { Flex } from "@chakra-ui/react";
import Home from "../sections/Home";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Experience from "../sections/Experience";
import Contact from "../sections/Contact";
import { useState } from "react";

export default function Body() {
  const [projectCounter, setProjectCounter] = useState<number>(0);

  return (
    <>
      <Flex as="main" py={8} flex="1" align="start" direction="column" gapY={10}>
        <Home />
        <About />
        <Skills projectCount={projectCounter} />
        <Projects count={setProjectCounter} />
        <Experience />
        <Contact />
      </Flex>
    </>
  )
}
