import React from 'react';
import { Navbar } from './Navbar';
import { Hero } from './GameifiedHero';
import { InteractiveCard } from './InteractiveCard';
import { Timeline } from './GameifiedTimeline';
import { Stats } from './GameifiedStats';
import { Prizes } from './GameifiedPrizes';
import JudgeCard from './JudgeCard';
import { FAQ } from './GameifiedFAQ';
import { RegistrationForm } from './RegistrationForm';
import { CyberpunkBackground } from './CyberpunkBackground';
import { CyberpunkButton } from './CyberpunkButton';

export const IntegrationTestPage: React.FC = () => {
  const mockTimelineData = [
    {
      date: "Day 1",
      title: "Registration Opens",
      description: "Sign up for the ultimate cyberpunk hackathon experience"
    },
    {
      date: "Day 2", 
      title: "Team Formation",
      description: "Connect with fellow hackers and form your crew"
    },
    {
      date: "Day 3",
      title: "Hacking Begins",
      description: "48 hours of intense coding and innovation"
    }
  ];

  const mockStats = [
    { label: "Participants", value: 500, suffix: "+" },
    { label: "Projects", value: 120, suffix: "" },
    { label: "Prize Pool", value: 50000, prefix: "$", suffix: "" },
    { label: "Hours", value: 48, suffix: "" }
  ];

  const mockPrizes = [
    {
      title: "Grand Prize",
      amount: "$25,000",
      description: "For the most innovative cyberpunk solution",
      gradient: "from-cyan-400 to-purple-600"
    },
    {
      title: "Runner Up",
      amount: "$15,000", 
      description: "Outstanding technical achievement",
      gradient: "from-purple-400 to-pink-600"
    },
    {
      title: "People's Choice",
      amount: "$10,000",
      description: "Community favorite project",
      gradient: "from-pink-400 to-cyan-600"
    }
  ];

  const mockJudges = [
    {
      name: "Alex Chen",
      role: "Senior AI Engineer",
      company: "CyberTech Corp",
      image: "/placeholder.svg",
      bio: "Leading expert in cyberpunk AI systems"
    },
    {
      name: "Maya Rodriguez", 
      role: "Blockchain Architect",
      company: "NeonChain",
      image: "/placeholder.svg",
      bio: "Pioneer in decentralized cyberpunk applications"
    }
  ];

  const mockFAQs = [
    {
      question: "What is the theme of this hackathon?",
      answer: "The theme is cyberpunk/futuristic technology with a focus on innovative solutions for tomorrow's digital world."
    },
    {
      question: "How long is the hackathon?",
      answer: "The hackathon runs for 48 hours of intensive coding and development."
    },
    {
      question: "What are the judging criteria?",
      answer: "Projects will be judged on innovation, technical execution, design, and alignment with the cyberpunk theme."
    }
  ];

  return (
    <div className="min-h-screen bg-deep-space text-ghost-white relative overflow-hidden">
      <CyberpunkBackground />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative z-10">
        <GameifiedHero />
      </section>

      {/* Interactive Cards Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-cyan">
            Featured Tracks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <InteractiveCard
              title="AI & Machine Learning"
              description="Build intelligent systems for the future"
              icon="🤖"
              gradient="from-cyan-400 to-purple-600"
            />
            <InteractiveCard
              title="Blockchain & Web3"
              description="Decentralized solutions for tomorrow"
              icon="⛓️"
              gradient="from-purple-400 to-pink-600"
            />
            <InteractiveCard
              title="IoT & Hardware"
              description="Connected devices and smart systems"
              icon="🔧"
              gradient="from-pink-400 to-cyan-600"
            />
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-magenta">
            Event Timeline
          </h2>
          <GameifiedTimeline items={mockTimelineData} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-cyan">
            By the Numbers
          </h2>
          <GameifiedStats stats={mockStats} />
        </div>
      </section>

      {/* Prizes Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-magenta">
            Prize Pool
          </h2>
          <GameifiedPrizes prizes={mockPrizes} />
        </div>
      </section>

      {/* Judges Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-cyan">
            Meet the Judges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockJudges.map((judge, index) => (
              <JudgeCard key={index} {...judge} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-magenta">
            Frequently Asked Questions
          </h2>
          <FAQ faqs={mockFAQs} />
        </div>
      </section>

      {/* Registration Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-cyan">
            Join the Revolution
          </h2>
          <RegistrationForm />
        </div>
      </section>

      {/* Button Testing Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 neon-text-magenta">
            Interactive Elements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-xl mb-4 text-ghost-white">Primary Buttons</h3>
              <div className="space-y-4">
                <CyberpunkButton variant="primary" size="lg">
                  Large Primary
                </CyberpunkButton>
                <CyberpunkButton variant="primary" size="md">
                  Medium Primary
                </CyberpunkButton>
                <CyberpunkButton variant="primary" size="sm">
                  Small Primary
                </CyberpunkButton>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl mb-4 text-ghost-white">Secondary Buttons</h3>
              <div className="space-y-4">
                <CyberpunkButton variant="secondary" size="lg">
                  Large Secondary
                </CyberpunkButton>
                <CyberpunkButton variant="secondary" size="md">
                  Medium Secondary
                </CyberpunkButton>
                <CyberpunkButton variant="secondary" size="sm">
                  Small Secondary
                </CyberpunkButton>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl mb-4 text-ghost-white">Ghost Buttons</h3>
              <div className="space-y-4">
                <CyberpunkButton variant="ghost" size="lg">
                  Large Ghost
                </CyberpunkButton>
                <CyberpunkButton variant="ghost" size="md">
                  Medium Ghost
                </CyberpunkButton>
                <CyberpunkButton variant="ghost" size="sm">
                  Small Ghost
                </CyberpunkButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};