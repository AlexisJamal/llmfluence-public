import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Mail, Calendar, Users, Database, Lock } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-12 w-12 text-primary mr-4" />
            <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how LLMfluence collects, uses, and protects your information.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <Calendar className="h-4 w-4 inline mr-2" />
            Last updated: July 2025
          </p>
        </div>

        <div className="space-y-8">
          {/* Information We Collect */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-6 w-6 mr-3 text-primary" />
                1. Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Account Information</h4>
                <p className="text-muted-foreground">
                  When you create an account, we collect your email address and any profile information you choose to provide. 
                  We use Supabase for secure authentication and may also collect OAuth information if you sign in with Google.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Website Analysis Data</h4>
                <p className="text-muted-foreground">
                  When you submit a website URL for analysis, we collect and process the URL, extract content from your website, 
                  and generate analysis reports including brand recognition scores, competitor information, and AI model responses.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Usage Information</h4>
                <p className="text-muted-foreground">
                  We automatically collect information about how you use our service, including analysis history, 
                  session data, and interaction patterns to improve our platform.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Technical Information</h4>
                <p className="text-muted-foreground">
                  We collect technical data including IP addresses, browser type, device information, and usage analytics 
                  to ensure service functionality and security.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary" />
                2. How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Service Provision</h4>
                <p className="text-muted-foreground">
                  We use your information to provide brand analysis services, including querying multiple large language models (LLMs), 
                  generating comprehensive reports, tracking your brand's presence across AI systems, and maintaining your analysis history.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Platform Improvement</h4>
                <p className="text-muted-foreground">
                  We analyze usage patterns and feedback to enhance our analysis algorithms, improve user experience, 
                  and develop new features for better brand intelligence insights.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Communication</h4>
                <p className="text-muted-foreground">
                  We may use your contact information to send service updates, analysis completion notifications, 
                  security alerts, and important platform announcements.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Security and Compliance</h4>
                <p className="text-muted-foreground">
                  We use collected data to detect fraud, prevent abuse, ensure platform security, 
                  and comply with legal obligations.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="h-6 w-6 mr-3 text-primary" />
                3. Third-Party Services and Data Sharing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Supabase (Authentication & Database)</h4>
                <p className="text-muted-foreground">
                  We use Supabase for secure user authentication and data storage. Your account information and analysis data 
                  are processed in accordance with Supabase's privacy policy and security standards.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Large Language Model Providers</h4>
                <p className="text-muted-foreground">
                  To perform brand analysis, we query various LLM providers (including but not limited to OpenAI, Anthropic, and others). 
                  Your website URLs and related content may be processed by these services to generate analysis results.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Analytics and Monitoring</h4>
                <p className="text-muted-foreground">
                  We may use analytics services to understand platform usage and performance. These services process anonymized 
                  or aggregated data to help us improve our service.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">No Sale of Personal Data</h4>
                <p className="text-muted-foreground">
                  We do not sell, rent, or trade your personal information to third parties for marketing purposes. 
                  Data sharing is limited to service provision and platform functionality.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-3 text-primary" />
                4. Data Security and Retention
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Security Measures</h4>
                <p className="text-muted-foreground">
                  We implement industry-standard security measures including encrypted data transmission, secure authentication, 
                  access controls, and regular security audits to protect your information.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Data Retention</h4>
                <p className="text-muted-foreground">
                  We retain your account information and analysis data for as long as your account is active or as needed to provide services. 
                  Analysis history is maintained to enable tracking and comparison over time.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Data Deletion</h4>
                <p className="text-muted-foreground">
                  You may request deletion of your account and associated data at any time. We will process deletion requests 
                  within 30 days, subject to legal retention requirements.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary" />
                5. Your Privacy Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Access and Portability</h4>
                <p className="text-muted-foreground">
                  You have the right to access your personal data and analysis results, and to receive a copy of your data 
                  in a portable format upon request.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Correction and Updates</h4>
                <p className="text-muted-foreground">
                  You can update your account information at any time through your account settings or by contacting us directly.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Deletion and Restriction</h4>
                <p className="text-muted-foreground">
                  You may request deletion of your personal data or restriction of processing. We will honor such requests 
                  in accordance with applicable privacy laws.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Opt-Out Rights</h4>
                <p className="text-muted-foreground">
                  You can opt out of non-essential communications and marketing emails through your account settings 
                  or unsubscribe links in emails.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-6 w-6 mr-3 text-primary" />
                6. Cookies and Tracking Technologies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Essential Cookies</h4>
                <p className="text-muted-foreground">
                  We use essential cookies for authentication, session management, and platform functionality. 
                  These cookies are necessary for the service to operate properly.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Analytics Cookies</h4>
                <p className="text-muted-foreground">
                  We may use analytics cookies to understand how users interact with our platform and to improve our services. 
                  You can manage cookie preferences through your browser settings.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="h-6 w-6 mr-3 text-primary" />
                7. International Data Transfers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our services may involve processing data across different countries through our third-party service providers. 
                We ensure that international data transfers comply with applicable privacy laws and that appropriate safeguards 
                are in place to protect your information.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-3 text-primary" />
                8. Children's Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our service is not intended for children under 13 years of age. We do not knowingly collect personal information 
                from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, 
                please contact us to have that information removed.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Privacy Policy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-primary" />
                9. Changes to This Privacy Policy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. 
                We will notify you of any material changes by posting the updated policy on our website and updating the "Last updated" date. 
                Your continued use of our service after such changes constitutes acceptance of the updated policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="h-6 w-6 mr-3 text-primary" />
                10. Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="bg-muted/30 p-4 rounded-lg">
                <p className="text-foreground font-medium">LLMfluence Privacy Team</p>
                <p className="text-muted-foreground">
                  <Mail className="h-4 w-4 inline mr-2" />
                  Email: llmfluenceai@gmail.com
                </p>
                <p className="text-muted-foreground mt-2">
                  We aim to respond to privacy inquiries within 48 hours.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 