import { ChevronLeft, ChevronRight, Award, Code, BookOpen, Trophy } from "lucide-react";
import { useState } from "react";

const achievements = [
  {
    icon: Code,
    title: "Project Development",
    description: "Successfully built and deployed multiple web applications using modern technologies like React and Tailwind CSS.",
    metric: "5+ Projects",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Currently pursuing engineering degree while mastering web development technologies and programming fundamentals.",
    metric: "2nd Year Student",
  },
  {
    icon: Trophy,
    title: "Problem Solving",
    description: "Developed strong analytical and logical thinking skills through programming challenges and academic coursework.",
    metric: "C & Python Expert",
  },
  {
    icon: Award,
    title: "Technical Skills",
    description: "Proficient in multiple programming languages and frameworks, with focus on front-end and back-end development.",
    metric: "Full Stack Ready",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % achievements.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + achievements.length) % achievements.length
    );
  };
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto 
      px-6 relative z-10"
      >
        {/* Section Header */}
        <div
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            My Journey
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground"
          >
            Learning and{" "}
            <span
              className="font-serif italic 
            font-normal text-white"
            >
              growing every day.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Achievement */}
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              {(() => {
                const currentAchievement = achievements[activeIdx];
                const IconComponent = currentAchievement.icon;
                return (
                  <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary-foreground" />
                  </div>
                );
              })()}

              <div className="pt-4">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-primary">
                  {achievements[activeIdx].title}
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {achievements[activeIdx].description}
                </p>
                <div className="text-2xl font-bold text-primary">
                  {achievements[activeIdx].metric}
                </div>
              </div>
            </div>

            {/* Testimonials Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {achievements.map((_, idx) => (
                  <button
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
