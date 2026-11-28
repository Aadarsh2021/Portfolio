"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import { FileText } from "lucide-react";
import { SiGithub } from "react-icons/si";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000]"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .8)" : "transparent",
        // backgroundImage:
        //   "linear-gradient(0deg, rgba(0, 0, 0, 0), rgb(0, 0, 0))",
      }}
      initial={{
        y: 0,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: 0,
        duration: 0.25,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between max-w-7xl mx-auto w-full gap-3")}>
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Button variant={"link"} className="text-sm sm:text-base font-bold px-0 tracking-tight">
            {config.author}
          </Button>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono text-muted-foreground">
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link href="/#skills" className="hover:text-foreground transition-colors">Tech Stack</Link>
          <Link href="/#experience" className="hover:text-foreground transition-colors">Experience</Link>
          <Link href="/#projects" className="hover:text-foreground transition-colors">Projects</Link>
          <Link href="/blogs" className="hover:text-foreground transition-colors">Blogs</Link>
          <Link href="/#contact" className="hover:text-foreground transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <FunnyThemeToggle className="w-8 h-8 flex items-center justify-center" />
          <Link
            href="/assets/Aadarsh Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
          >
            <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs font-mono">
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </Button>
          </Link>
          <Link
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
            aria-label="GitHub Profile"
          >
            <Button variant="outline" size="icon" className="w-8 h-8">
              <SiGithub className="w-4 h-4" />
            </Button>
          </Link>
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            className={cn(
              styles.el,
              "m-0 px-2 h-8 bg-transparent flex items-center justify-center"
            )}
          >
            <div className="relative hidden md:flex items-center w-10 justify-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ""
                }`}
            ></div>
          </Button>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
