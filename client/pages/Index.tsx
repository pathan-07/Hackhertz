import { Navbar } from "../components/Navbar";
import { Hero } from "../components/GameifiedHero";
import { InteractiveCard } from "../components/InteractiveCard";
import { Timeline } from "../components/GameifiedTimeline";
import { Stats } from "../components/GameifiedStats";
import { Prizes } from "../components/GameifiedPrizes";
import { FAQ } from "../components/GameifiedFAQ";
import { RegistrationPopover } from "../components/RegistrationPopover.jsx";
import JudgeCard from "../components/JudgeCard";
import CyberpunkBackgroundWrapper from "../components/CyberpunkBackgroundWrapper";
import PerformanceOptimizedBackground from "../components/PerformanceOptimizedBackground";
import { motion } from "framer-motion";
import {
  Code,
  Brain,
  ArrowUp,
  ChevronDown,
  Mail,
  Instagram,
  Linkedin,
  UserPlus,
} from "lucide-react";
import { useState, useEffect } from "react";
import { RegistrationForm } from "@/components/RegistrationForm.jsx";

const themes = [
  {
    icon: <Brain className="h-10 w-10" />,
    emoji: "🤖",
    title: "AI & Machine Learning",
    description:
      "Build intelligent systems that can learn, adapt, and solve complex problems using artificial intelligence.",
  },
  {
    icon: <Code className="h-10 w-10" />,
    emoji: "🔗",
    title: "Blockchain",
    description:
      "Create decentralized applications and explore blockchain technology solutions for real-world problems.",
  },
];

const timeline = [
  {
    date: "Day 1",
    event: "Inauguration",
    time: "Opening ceremony, rules, and problem statement announcement",
    completed: false,
  },
  {
    date: "Day 1",
    event: "Team Registration",
    time: "Team check-ins and workspace allocation",
    completed: false,
  },
  {
    date: "Day 1",
    event: "Building Begins",
    time: "Coding and idea execution starts",
    completed: false,
  },
  {
    date: "Day 1",
    event: "Mentorship Rounds",
    time: "Mentors guide teams with feedback",
    completed: false,
  },
  {
    date: "Day 2",
    event: "Final Touch-ups",
    time: "Finalize projects and prepare presentations",
    completed: false,
  },
  {
    date: "Day 2",
    event: "Presentations",
    time: "Each team pitches to judges",
    completed: false,
  },
  {
    date: "Day 2",
    event: "Results & Prize Distribution",
    time: "Winners declared and certificates distributed",
    completed: false,
  },
];

const judges = [
  { name: "Dr. XYZ", title: "Professor, Comp. Dept. SSIT", image: "👨‍���" },
  { name: "Prof. ABC", title: "Head of Department, SSIT", image: "👩‍🏫" },
  { name: "Mr. DEF", title: "Industry Expert", image: "👨‍💼" },
  { name: "Ms. GHI", title: "Tech Lead, Fortune 500", image: "👩‍💼" },
];

const faqs = [
  {
    question: "Who can participate?",
    answer:
      "All students are eligible to participate. We welcome students from all departments and years.",
  },
  {
    question: "What is the team size?",
    answer:
      "Teams must have minimum 4 and maximum 5 members. You can register as a team or individually.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "Yes, the participation fee is ₹50 per person. This is a minimal fee to ensure serious participation.",
  },
  {
    question: "What about food arrangements?",
    answer:
      "A food van will be arranged inside the college campus. Students can buy food by themselves from the food van.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, enthusiasm, and innovative ideas! We'll provide workspace and WiFi connectivity.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "Not at all! HackHertz welcomes beginners. We'll have mentors available to guide you throughout the event.",
  },
  {
    question: "What are the judging criteria?",
    answer:
      "Projects will be evaluated based on innovation, technical implementation, presentation, and potential real-world impact.",
  },
];

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 p-3 bg-gradient-to-r from-hackhertz-blue to-hackhertz-purple text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <ArrowUp className="h-6 w-6" />
    </motion.button>
  );
}

function FAQItem({
  faq,
  isOpen,
  onClick,
}: {
  faq: any;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div initial={false} className="glassmorphism-dark p-6 mb-4">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-5 w-5 text-white/70" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="text-white/80 mt-4 leading-relaxed">{faq.answer}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Index() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  const openRegistration = () => {
    setIsRegistrationOpen(true);
  };

  const closeRegistration = () => {
    setIsRegistrationOpen(false);
  };

  return (
    <PerformanceOptimizedBackground className="min-h-screen bg-hackhertz-dark">
      <div className="relative z-10">
        <Navbar onOpenRegistration={openRegistration} />
        <Hero onOpenRegistration={openRegistration} />

        {/* About Section */}
        <section
          id="about"
          className="py-20 bg-gradient-to-b from-hackhertz-dark to-purple-900/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                What is <span className="text-gradient">HackHertz?</span>
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                A 2-day offline hackathon fostering innovation and collaboration
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glassmorphism-dark p-8"
              >
                <h3 className="text-2xl font-semibold text-white mb-6">
                  Innovation Through Collaboration
                </h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  HackHertz is a 2-day offline hackathon organized by SSIT where students
                  work in teams to solve real-world open innovation problems
                  using technology. It fosters collaboration, creativity,
                  critical thinking, and communication skills.
                </p>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Organized by Shree Swaminarayan Institute Of Technology, Bhat,
                  this event is designed to give students a platform to create
                  impactful projects while simulating an industry-like
                  environment.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-hackhertz-green rounded-full"></div>
                    <span className="text-white/90">
                      Team Size: 4-5 members
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-hackhertz-blue rounded-full"></div>
                    <span className="text-white/90">
                      Participation Fee: ₹50 per person
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-hackathon-purple rounded-full"></div>
                    <span className="text-white/90">
                      Food van available on campus
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Stats
                  stats={[
                    { value: 2, label: "Days", icon: "calendar", color: "#3b82f6" },
                    { value: "₹50", label: "Per Person", icon: "price", color: "#22c55e" },
                    { value: 2, label: "Domains", icon: "domains", color: "#8b5cf6" },
                    { value: "4-5", label: "Team Size", icon: "users", color: "#3b82f6" }
                  ]}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Themes Section */}
        <section
          id="themes"
          className="py-20 bg-gradient-to-b from-purple-900/20 to-hackathon-dark"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Problem <span className="text-gradient">Domains</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Problem statements across these innovative domains
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {themes.map((theme, index) => (
                <InteractiveCard
                  key={theme.title}
                  title={theme.title}
                  description={theme.description}
                  icon={theme.icon}
                  emoji={theme.emoji}
                  color={index === 0 ? 'from-blue-500 to-purple-600' : 'from-green-500 to-blue-600'}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section
          id="timeline"
          className="py-20 bg-gradient-to-b from-hackathon-dark to-purple-900/20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Event <span className="text-gradient">Timeline</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Mark your calendars for these important dates
              </p>
            </motion.div>

            <Timeline items={timeline} />
          </div>
        </section>

        {/* Prizes Section */}
        <section
          id="prizes"
          className="py-20 bg-gradient-to-b from-purple-900/20 to-hackathon-dark"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Prizes & <span className="text-gradient">Perks</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Amazing rewards await the most innovative teams
              </p>
            </motion.div>

            <Prizes onOpenRegistration={openRegistration} />
          </div>
        </section>

        {/* Judges & Mentors Section */}
        <section
          id="judges"
          className="py-20 bg-gradient-to-b from-hackathon-dark to-purple-900/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Meet the <span className="text-gradient">Jury</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Learn from industry experts and academic leaders
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {judges.map((judge, index) => (
                <JudgeCard key={judge.name} judge={judge} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Sponsors Section */}
        <section
          id="sponsors"
          className="py-20 bg-gradient-to-b from-purple-900/20 to-hackathon-dark"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Our <span className="text-gradient">Supporters</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Proudly supported by our institutional partners
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center items-center gap-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glassmorphism-dark p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-hackathon-blue to-hackathon-purple rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">SSIT</span>
                </div>
                <h3 className="text-white font-semibold">SSIT</h3>
                <p className="text-white/60 text-sm">Title Sponsor</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="glassmorphism-dark p-8 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-hackathon-green to-hackathon-blue rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm">COMP</span>
                </div>
                <h3 className="text-white font-semibold">
                  Computer Department
                </h3>
                <p className="text-white/60 text-sm">Academic Partner</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section
          id="register"
          className="py-20 bg-gradient-to-b from-purple-900/20 to-hackathon-dark"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Join the <span className="text-gradient">Challenge</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Register your team now to participate in HackHertz
              </p>
            </motion.div>

            <RegistrationForm />
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="py-20 bg-gradient-to-b from-hackathon-dark to-purple-900/20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-4">
                Have <span className="text-gradient">Questions?</span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Find answers to commonly asked questions about HackHertz
              </p>
            </motion.div>

            <FAQ faqs={faqs} onOpenRegistration={openRegistration} />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Contact
                </h3>
                <div className="space-y-3">
                  <a
                    href="mailto:skilldevelopmentclub.ssit@gmail.com"
                    className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>skilldevelopmentclub.ssit@gmail.com</span>
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Social Media
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Quick Links
                </h3>
                <div className="space-y-2">
                  <a
                    href="https://ssit.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-white/70 hover:text-white transition-colors"
                  >
                    SSIT Website
                  </a>
                  <a
                    href="#about"
                    className="block text-white/70 hover:text-white transition-colors"
                  >
                    About HackHertz
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 mt-8 pt-8 text-center">
              <p className="text-white/60">
                HackHertz - Made with ❤️ by Skill Development Club, SSIT
              </p>
            </div>
          </div>
        </footer>

        <ScrollToTop />

        {/* Registration Popover */}
        <RegistrationPopover
          isOpen={isRegistrationOpen}
          onClose={closeRegistration}
        />
      </div>
    </PerformanceOptimizedBackground>
  );
}
