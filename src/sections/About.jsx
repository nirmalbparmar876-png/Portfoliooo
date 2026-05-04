import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Learning & Growth",
    description:
      "Continuously expanding my knowledge in web development and programming.",
  },
  {
    icon: Rocket,
    title: "Project Building",
    description:
      "Creating practical projects to apply what I learn in real-world scenarios.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Working with peers and mentors to solve problems together.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Developing logical thinking and creative solutions to technical challenges.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Learning and building,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one project at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a second-year engineering student at RCPIT with a passion for
                web development. My journey into programming started with curiosity
                about how websites work, and it has grown into a dedicated pursuit
                of creating digital solutions.
              </p>
              <p>
                I specialize in front-end technologies like React, CSS, and Tailwind,
                while also exploring back-end development with Python and databases.
                I've built several projects that showcase my growing skills and
                understanding of software development.
              </p>
              <p>
                When I'm not coding, you'll find me studying engineering concepts,
                participating in coding challenges, or exploring new technologies
                to expand my knowledge and capabilities.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to master the fundamentals of engineering and programming,
                building practical projects that solve real problems and prepare me
                for a successful career in technology."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
