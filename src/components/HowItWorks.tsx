import { ArrowRight, Globe, Cpu, FileText, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Globe,
    title: "Enter Your URL",
    description: "Simply paste your website URL into our analysis tool",
    step: "01"
  },
  {
    icon: Cpu,
    title: "AI Processing",
    description: "Our advanced algorithms analyze your site across multiple LLM datasets",
    step: "02"
  },
  {
    icon: FileText,
    title: "Generate Report",
    description: "Comprehensive analysis report is generated with detailed insights",
    step: "03"
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    description: "Monitor your brand's AI presence and influence over time",
    step: "04"
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-accent-gradient/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get insights into your brand's AI presence in just four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="text-center animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-card rounded-lg shadow-elegant">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 z-10">
                  <ArrowRight className="h-6 w-6 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};