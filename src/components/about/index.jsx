"use client";
import React, { useState } from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";
import ChatBot from "./ChatBot";

const AboutDetails = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section className="py-20 w-full relative">
      {/* Space/Jungle Atmosphere - Subtle Background Effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-accent/60 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-accent/40 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent/50 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>

      {/* Minimalist Tab Navigation */}
      <div className="mb-12 flex gap-4 overflow-x-auto pb-2 relative z-10">
        {["overview", "experience", "skills", "chatbot"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 text-sm font-light capitalize transition-all whitespace-nowrap border-b-2 ${
              activeTab === tab
                ? "border-accent text-accent"
                : "border-transparent text-foreground/60 hover:text-foreground hover:border-accent/30"
            }`}
          >
            {tab === "chatbot" ? "AI Assistant" : tab}
          </button>
        ))}
      </div>

      {/* Chatbot Tab */}
      {activeTab === "chatbot" && (
        <div className="mb-12 relative z-10">
          <ChatBot />
        </div>
      )}

      <div className="grid grid-cols-12 gap-6 xs:gap-8 md:gap-12 w-full relative z-10">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl text-left w-full mb-6 font-light tracking-wide">
                  Technical Consultant & AI/ML Engineer
                </h2>
                <div className="space-y-6 text-foreground/80 leading-relaxed">
                  <p className="font-light text-sm sm:text-base md:text-lg">
                    I'm a Technical Consultant at ValueLabs specializing in AI/ML engineering,
                    full-stack development, and big data analytics. Graduated in 2025 with B.Tech
                    in Computer Science (Big Data Analytics) from SRM University, AP with a
                    stellar 9.1/10 CGPA.
                  </p>
                  <p className="font-light text-sm sm:text-base md:text-lg">
                    <span className="text-accent font-normal">What I Do:</span> I architect and deploy
                    production-grade ML pipelines, LLM-powered applications, and intelligent
                    automation systems. From processing 5M+ healthcare claims in Snowflake to
                    building conversational BI platforms and AI-powered code migration tools,
                    I deliver measurable business impact.
                  </p>
                  <p className="font-light text-sm sm:text-base md:text-lg">
                    <span className="text-accent font-normal">Tech Stack:</span> Python, TensorFlow,
                    PyTorch, Langchain, RAG Systems, Snowflake, PySpark, AWS, Docker, React,
                    Next.js, Django, FastAPI, and more. I thrive at the intersection of ML
                    research and production engineering.
                  </p>
                  <p className="font-light text-sm sm:text-base md:text-lg">
                    <span className="text-accent font-normal">Achievements:</span> 3x National Hackathon
                    Winner (HACKSRM 5.0, IEEE-BPIT Datathon, STPI Hackathon), Amazon ML Summer
                    School Graduate, Board Member at Next Tech Lab & Syndicate McCarthy Lab.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="space-y-8">
              <h2 className="text-2xl md:text-3xl text-left w-full font-light tracking-wide">
                Work Experience
              </h2>
              <div className="space-y-6">
                <div className="border-l-2 border-accent/50 pl-6">
                  <h3 className="font-normal text-lg text-accent">Technical Consultant</h3>
                  <p className="text-sm text-foreground/60 mt-1">ValueLabs | July 2024 - Present</p>
                  <ul className="mt-4 space-y-3 text-sm sm:text-base text-foreground/80">
                    <li>Engineered Snowflake ML pipeline processing 5M+ claim records</li>
                    <li>Built AI-powered BI platform with conversational NLU</li>
                    <li>Designed PPO Stack Optimization System (15-20% improvement)</li>
                    <li>Created Figma Plugin (40% faster prototyping)</li>
                    <li>Developed AI Merge Conflict Resolver Agent</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-8">
              <h2 className="text-2xl md:text-3xl text-left w-full font-light tracking-wide">
                Skills & Technologies
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-normal text-accent mb-3">ML/AI Frameworks</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Langchain", "RAG Systems", "OpenAI API"].map(skill => (
                      <span key={skill} className="px-4 py-2 bg-accent/5 border border-accent/20 text-sm text-foreground/80">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-normal text-accent mb-3">Big Data & Cloud</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Snowflake", "PySpark", "Kafka", "Airflow", "AWS", "Docker", "Kubernetes"].map(skill => (
                      <span key={skill} className="px-4 py-2 bg-accent/5 border border-accent/20 text-sm text-foreground/80">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-normal text-accent mb-3">Full-Stack Development</h3>
                  <div className="flex flex-wrap gap-3">
                    {["React", "Next.js", "Django", "FastAPI", "Node.js", "MongoDB", "PostgreSQL"].map(skill => (
                      <span key={skill} className="px-4 py-2 bg-accent/5 border border-accent/20 text-sm text-foreground/80">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            10+ <sub className="font-semibold text-base">Major Projects</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            3{" "}
            <sub className="font-semibold text-base">Hackathons Won</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full sm:col-span-6 md:col-span-4 !p-0"}
        >
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/top-langs?username=divyanshusingh5&theme=transparent&hide_border=true&title_color=00FF88&text_color=FFFFFF&icon_color=00FF88&text_bold=false`}
            alt="Divyanshu Singh"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-8 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api?username=divyanshusingh5&theme=transparent&hide_border=true&title_color=00FF88&text_color=FFFFFF&icon_color=00FF88&text_bold=false`}
            alt="Divyanshu Singh"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=python,tensorflow,pytorch,sklearn,aws,docker,kubernetes,git,github,mongodb,mysql,postgres,redis,snowflake,react,nextjs,nodejs,django,fastapi,tailwind,html,css,js,ts,kafka,spark,airflow,tableau,linux,vscode`}
            alt="Divyanshu Singh Skills"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STREAK_STATS_URL}?user=divyanshusingh5&theme=dark&hide_border=true&type=svg&background=EB545400&ring=00FF88&currStreakLabel=00FF88`}
            alt="Divyanshu Singh"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <Link
            href="https://github.com/divyanshusingh5/Gender_Identification_From_TWEET"
            target="_blank"
            className="w-full"
          >
            <img
              className="w-full h-auto"
              src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/pin/?username=divyanshusingh5&repo=Gender_Identification_From_TWEET&theme=transparent&hide_border=true&title_color=00FF88&text_color=FFFFFF&icon_color=00FF88&text_bold=false&description_lines_count=2`}
              alt="LexiGender Project"
              loading="lazy"
            />
          </Link>
        </ItemLayout>
      </div>
    </section>
  );
};

export default AboutDetails;
