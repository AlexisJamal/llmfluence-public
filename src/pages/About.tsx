import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Twitter, Mail, ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <div className="bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <BarChart3 className="h-12 w-12 text-primary mr-4" />
            <h1 className="text-4xl font-bold text-foreground">About LLMfluence</h1>
          </div>
        </div>

        <div className="space-y-12">
          {/* Mission */}
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-tight">
              We help brands understand their presence in the age of AI.
            </h2>
          </div>

          {/* Why */}
          <Card>
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                As AI models become the primary way people discover information, traditional SEO and digital marketing 
                metrics don't tell the full story. Brands need to know how they're represented when someone asks 
                ChatGPT about their industry, competitors, or solutions. LLMfluence bridges this gap by analyzing 
                brand presence across multiple language models, giving you insights that matter in an AI-first world.
              </p>
            </CardContent>
          </Card>

          {/* Founder */}
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              Built by <span className="font-medium text-foreground">Alex</span>, a developer focused on making AI transparency accessible to businesses.
            </p>
          </div>

          {/* Future Direction */}
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground mb-6">
                We're building towards real-time brand monitoring, competitive analysis across AI training data, 
                and actionable recommendations to improve your AI visibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  className="flex items-center"
                  onClick={() => window.open('https://x.com/alex_dot_ai', '_blank')}
                >
                  <Twitter className="h-4 w-4 mr-2" />
                  Follow the journey
                  <ArrowUpRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Feedback CTA */}
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">
              Early days means your feedback shapes the product.
            </p>
            <Button 
              variant="ghost"
              className="flex items-center mx-auto"
              onClick={() => window.location.href = 'mailto:llmfluenceai@gmail.com?subject=Feedback'}
            >
              <Mail className="h-4 w-4 mr-2" />
              Share your thoughts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 