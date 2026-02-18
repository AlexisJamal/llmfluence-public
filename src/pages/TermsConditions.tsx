import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, FileText, Calendar, AlertTriangle, Shield, Users, CreditCard, Gavel } from "lucide-react";

const TermsConditions = () => {
  return (
    <div className="bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Scale className="h-12 w-12 text-primary mr-4" />
            <h1 className="text-4xl font-bold text-foreground">Terms & Conditions</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            These terms govern your use of LLMfluence's brand analysis platform and services.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <Calendar className="h-4 w-4 inline mr-2" />
            Last updated: July 2025
          </p>
        </div>

        <div className="space-y-8">
          {/* Acceptance of Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-6 w-6 mr-3 text-primary" />
                1. Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                By accessing or using LLMfluence ("the Service"), you agree to be bound by these Terms and Conditions ("Terms"). 
                If you do not agree to these Terms, please do not use our Service. These Terms apply to all users, including 
                visitors, registered users, and any other users of the Service.
              </p>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary" />
                2. Service Description
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Platform Overview</h4>
                <p className="text-muted-foreground">
                  LLMfluence is a brand analysis platform that measures and analyzes your brand's presence within large language models (LLMs). 
                  Our service provides insights into how AI systems understand and represent your brand across multiple model providers.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Core Features</h4>
                <p className="text-muted-foreground">
                  The Service includes brand recognition analysis, competitor identification, sentiment tracking, 
                  influence measurement across AI training data, comprehensive reporting, and historical trend analysis.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Service Availability</h4>
                <p className="text-muted-foreground">
                  We strive to maintain high service availability but do not guarantee uninterrupted access. 
                  The Service may be temporarily unavailable due to maintenance, updates, or unforeseen circumstances.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* User Accounts and Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-3 text-primary" />
                3. User Accounts and Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Account Creation</h4>
                <p className="text-muted-foreground">
                  To use certain features of our Service, you must create an account with accurate and complete information. 
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities 
                  that occur under your account.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">User Responsibilities</h4>
                <p className="text-muted-foreground">
                  You agree to use the Service only for lawful purposes and in accordance with these Terms. 
                  You are responsible for ensuring that any websites you submit for analysis belong to you or 
                  that you have appropriate authorization to analyze them.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Account Security</h4>
                <p className="text-muted-foreground">
                  You must immediately notify us of any unauthorized use of your account or any other breach of security. 
                  We are not liable for any loss or damage arising from your failure to protect your account information.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Acceptable Use Policy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3 text-primary" />
                4. Acceptable Use Policy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Prohibited Activities</h4>
                <p className="text-muted-foreground mb-2">You may not use our Service to:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Analyze websites that you do not own or have authorization to analyze</li>
                  <li>Attempt to reverse engineer or interfere with our analysis algorithms</li>
                  <li>Use automated tools to overwhelm our systems or disrupt service availability</li>
                  <li>Submit malicious content, spam, or inappropriate material</li>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights of others</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Content Standards</h4>
                <p className="text-muted-foreground">
                  Any content you submit must be accurate, legal, and not harmful to others. 
                  We reserve the right to refuse analysis of websites that contain illegal, 
                  harmful, or inappropriate content.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-6 w-6 mr-3 text-primary" />
                5. Intellectual Property Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Our Intellectual Property</h4>
                <p className="text-muted-foreground">
                  The Service, including all content, features, functionality, algorithms, and technology, 
                  is owned by LLMfluence and is protected by copyright, trademark, and other intellectual property laws. 
                  You may not copy, modify, or create derivative works of our Service.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Your Content</h4>
                <p className="text-muted-foreground">
                  You retain ownership of any websites or content you submit for analysis. By using our Service, 
                  you grant us a limited license to access and analyze your content solely for the purpose of 
                  providing our analysis services.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Analysis Results</h4>
                <p className="text-muted-foreground">
                  You own the analysis results and reports generated for your websites. However, we may use 
                  aggregated and anonymized data derived from our analyses to improve our services and algorithms.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-6 w-6 mr-3 text-primary" />
                6. Payment Terms and Billing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Pricing and Billing</h4>
                <p className="text-muted-foreground">
                  Certain features of our Service may require payment. Current pricing is available on our website 
                  and may be updated from time to time. You agree to pay all applicable fees as described in your 
                  chosen service plan.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Payment Processing</h4>
                <p className="text-muted-foreground">
                  Payments are processed through secure third-party payment processors. You are responsible for 
                  providing accurate payment information and authorizing charges to your payment method.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Refunds</h4>
                <p className="text-muted-foreground">
                  Refund policies, if applicable, will be clearly stated at the time of purchase. 
                  We reserve the right to modify our refund policies with reasonable notice.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Service Limitations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3 text-primary" />
                7. Service Limitations and Disclaimers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Analysis Accuracy</h4>
                <p className="text-muted-foreground">
                  While we strive to provide accurate analysis results, our Service depends on data from third-party LLM providers 
                  and may not always reflect complete or current information. Results should be used as insights rather than 
                  definitive statements about your brand's presence.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Third-Party Dependencies</h4>
                <p className="text-muted-foreground">
                  Our Service relies on various third-party providers for LLM access, authentication, and infrastructure. 
                  We are not responsible for the availability or performance of these third-party services.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Service Modifications</h4>
                <p className="text-muted-foreground">
                  We reserve the right to modify, suspend, or discontinue any aspect of our Service at any time. 
                  We will provide reasonable notice of significant changes when possible.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-6 w-6 mr-3 text-primary" />
                8. Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Disclaimer of Warranties</h4>
                <p className="text-muted-foreground">
                  The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. 
                  We disclaim all warranties, including but not limited to merchantability, fitness for a particular purpose, 
                  and non-infringement.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Limitation of Damages</h4>
                <p className="text-muted-foreground">
                  In no event shall LLMfluence be liable for any indirect, incidental, special, consequential, or punitive damages, 
                  including but not limited to loss of profits, data, or business opportunities, arising from your use of the Service.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Maximum Liability</h4>
                <p className="text-muted-foreground">
                  Our total liability for any claims arising from your use of the Service shall not exceed the amount 
                  you paid for the Service in the 12 months preceding the claim.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3 text-primary" />
                9. Termination
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Termination by You</h4>
                <p className="text-muted-foreground">
                  You may terminate your account at any time by contacting us or using account deletion features 
                  when available. Upon termination, your access to the Service will cease.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Termination by Us</h4>
                <p className="text-muted-foreground">
                  We may terminate or suspend your account immediately if you violate these Terms, engage in fraudulent activities, 
                  or for any other reason at our sole discretion, with or without notice.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Effects of Termination</h4>
                <p className="text-muted-foreground">
                  Upon termination, your right to use the Service will cease immediately. We may delete your account data 
                  in accordance with our Privacy Policy, but some provisions of these Terms will survive termination.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Gavel className="h-6 w-6 mr-3 text-primary" />
                10. Governing Law and Disputes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Applicable Law</h4>
                <p className="text-muted-foreground">
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
                  where LLMfluence operates, without regard to conflict of law principles.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Dispute Resolution</h4>
                <p className="text-muted-foreground">
                  Any disputes arising from these Terms or your use of the Service should first be addressed through 
                  direct communication with our support team. We encourage good faith efforts to resolve disputes amicably.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Jurisdiction</h4>
                <p className="text-muted-foreground">
                  You agree that any legal action or proceeding arising from these Terms shall be brought exclusively 
                  in the courts of competent jurisdiction where LLMfluence operates.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-primary" />
                11. Changes to Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We may update these Terms from time to time to reflect changes in our services, legal requirements, 
                or business practices. We will notify you of material changes by posting the updated Terms on our website 
                and updating the "Last updated" date. Your continued use of the Service after such changes constitutes 
                acceptance of the updated Terms.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-6 w-6 mr-3 text-primary" />
                12. Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms & Conditions, please contact us:
              </p>
              <div className="bg-muted/30 p-4 rounded-lg">
                <p className="text-foreground font-medium">LLMfluence Legal Team</p>
                <p className="text-muted-foreground">
                  <FileText className="h-4 w-4 inline mr-2" />
                  Email: llmfluenceai@gmail.com
                </p>
                <p className="text-muted-foreground mt-2">
                  Subject line: "Terms & Conditions Inquiry"
                </p>
                <p className="text-muted-foreground">
                  We aim to respond to legal inquiries within 48 hours.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Severability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Scale className="h-6 w-6 mr-3 text-primary" />
                13. Severability and Entire Agreement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Severability</h4>
                <p className="text-muted-foreground">
                  If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions 
                  shall remain in full force and effect.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Entire Agreement</h4>
                <p className="text-muted-foreground">
                  These Terms, together with our Privacy Policy, constitute the entire agreement between you and LLMfluence 
                  regarding your use of the Service and supersede all prior agreements and understandings.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions; 