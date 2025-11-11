import { useState } from 'react';
import { ChevronLeft, ChevronRight, Shield, AlertTriangle, Target, Lightbulb, CheckCircle, XCircle, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const IncidentResponsePresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      title: "Automating and Enhancing Incident Response",
      subtitle: "for Banking Organizations Security",
      type: "title",
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          <Shield className="w-32 h-32 text-blue-600" />
          <h1 className="text-6xl font-bold text-gray-900 text-center">
            Incident Response Ecosystem
          </h1>
          <h2 className="text-4xl font-semibold text-blue-600 text-center">
            Banking Security
          </h2>
          <p className="text-xl text-gray-600 mt-8">Gérance Informatique (GI)</p>
        </div>
      )
    },
    
    // Slide 2: Introduction
    {
      title: "Introduction",
      type: "content",
      content: (
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Introduction</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <h3 className="text-2xl font-semibold text-blue-900 mb-4">Context</h3>
              <p className="text-gray-700 leading-relaxed">
                The banking industry faces unprecedented cyber threats, with a <span className="font-bold text-red-600">1,318% increase</span> in ransomware attacks in 2021.
              </p>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
              <h3 className="text-2xl font-semibold text-red-900 mb-4">Real Example</h3>
              <p className="text-gray-700 leading-relaxed">
                March 23, 2022: Tunisian Central Bank detected a cyber-attack causing significant disruptions to operations and website services.
              </p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200 mt-6">
            <h3 className="text-2xl font-semibold text-green-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              Gérance Informatique (GI) is establishing a <span className="font-bold">next-generation Security Operations Center (SOC)</span> with automated and customized incident response capabilities specifically designed for the banking sector.
            </p>
          </Card>

          <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400">
            <p className="text-gray-800 italic">
              "Banks must comply with industry standards while preventing emerging security threats through specific rules and regulations set by regulators and auditors."
            </p>
          </div>
        </div>
      )
    },

    // Slide 3: Problématique
    {
      title: "Problématique",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-12 h-12 text-red-600" />
            <h2 className="text-4xl font-bold text-gray-900">Problématique</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-red-50 border-red-200">
              <h3 className="text-xl font-semibold text-red-900 mb-4 flex items-center gap-2">
                <XCircle className="w-6 h-6" />
                Security Challenges
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Exponential increase in sophisticated cyber attacks targeting financial institutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Complex regulatory compliance requirements (ISO27001, GDPR, PCI DSS, Basel III)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  <span>Manual incident response processes are slow and error-prone</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-orange-50 border-orange-200">
              <h3 className="text-xl font-semibold text-orange-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Operational Issues
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Lack of unified management dashboard for centralized monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Difficulty integrating diverse data sources and security tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Insufficient threat intelligence and proactive threat hunting capabilities</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 mt-6">
            <h3 className="text-xl font-semibold text-purple-900 mb-4">Critical Need</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Banking organizations require an <span className="font-bold text-purple-700">automated, intelligent, and compliant</span> incident response ecosystem that can detect, analyze, and respond to threats in real-time while maintaining regulatory compliance.
            </p>
          </Card>
        </div>
      )
    },

    // Slide 4: Objectifs
    {
      title: "Objectifs",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <Target className="w-12 h-12 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-900">Objectifs du Projet</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <h3 className="text-xl font-semibold text-blue-900">Business Context</h3>
              </div>
              <p className="text-gray-700">
                Provide comprehensive perspective on business context, identify critical assets, threats, vulnerabilities, and security incident repercussions.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <h3 className="text-xl font-semibold text-green-900">Architecture Design</h3>
              </div>
              <p className="text-gray-700">
                Design and provide a layered architecture that modularizes SOC components for scalability and efficiency.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <h3 className="text-xl font-semibold text-purple-900">Solution Deployment</h3>
              </div>
              <p className="text-gray-700">
                Deploy, configure, and integrate appropriate security solutions for both physical and virtual infrastructures.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                <h3 className="text-xl font-semibold text-orange-900">Customization</h3>
              </div>
              <p className="text-gray-700">
                Prepare and customize the solution with tailored playbooks and automation scripts for banking scenarios.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-red-50 to-rose-50 border-red-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">5</div>
                <h3 className="text-xl font-semibold text-red-900">Testing & Validation</h3>
              </div>
              <p className="text-gray-700">
                Test effectiveness and efficiency of deployed SOC solution against internal and external attacks.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold">6</div>
                <h3 className="text-xl font-semibold text-teal-900">Compliance Review</h3>
              </div>
              <p className="text-gray-700">
                Provide comprehensive review of organization's adherence to regulatory health compliance standards.
              </p>
            </Card>
          </div>
        </div>
      )
    },

    // Slide 5: Solution Proposée - Part 1
    {
      title: "Solution Proposée - Architecture",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <Lightbulb className="w-12 h-12 text-yellow-600" />
            <h2 className="text-4xl font-bold text-gray-900">Solution Proposée</h2>
          </div>

          <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="text-2xl font-bold mb-4">Next-Generation SOC with Automated Incident Response</h3>
            <p className="text-lg">
              A unified, intelligent security ecosystem combining SIEM, SOAR, and advanced analytics for banking organizations.
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">SIEM Layer</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Data integration from diverse sources</li>
                <li>• Log correlation and enrichment</li>
                <li>• Real-time threat detection</li>
                <li>• Compliance monitoring</li>
                <li>• Advanced analytics & ML</li>
              </ul>
            </Card>

            <Card className="p-6 bg-purple-50 border-purple-200">
              <h3 className="text-xl font-semibold text-purple-900 mb-4">SOAR Layer</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Automated playbooks</li>
                <li>• Orchestration of security tools</li>
                <li>• Incident response automation</li>
                <li>• Threat intelligence integration</li>
                <li>• Ticketing system integration</li>
              </ul>
            </Card>

            <Card className="p-6 bg-green-50 border-green-200">
              <h3 className="text-xl font-semibold text-green-900 mb-4">Management Layer</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Unified dashboard</li>
                <li>• Centralized monitoring</li>
                <li>• Reporting & analytics</li>
                <li>• Compliance tracking</li>
                <li>• Performance metrics</li>
              </ul>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200 mt-6">
            <h3 className="text-xl font-semibold text-indigo-900 mb-4">Key Differentiators</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Banking-specific threat scenarios</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Automated threat hunting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">End-to-end encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Regulatory compliance built-in</span>
              </div>
            </div>
          </Card>
        </div>
      )
    },

    // Slide 6: Solution Proposée - Part 2 (Key Features)
    {
      title: "Solution Proposée - Fonctionnalités Clés",
      type: "content",
      content: (
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Fonctionnalités Clés</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">🔗 Data Integration</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Multi-source integration (logs, network, endpoints, cloud)</li>
                <li>• Support for Syslog, JSON, various log formats</li>
                <li>• Data encryption at rest and in transit</li>
              </ul>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">🧠 Advanced Analytics</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Machine learning for threat detection</li>
                <li>• Behavioral analysis capabilities</li>
                <li>• Custom algorithms for specific needs</li>
              </ul>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <h3 className="text-lg font-semibold text-green-900 mb-3">⚡ Automated Response</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Kill/interrupt malicious processes automatically</li>
                <li>• Containment, eradication, and recovery</li>
                <li>• Incident categorization and prioritization</li>
              </ul>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <h3 className="text-lg font-semibold text-orange-900 mb-3">🎯 Threat Intelligence</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Integration with threat intelligence feeds</li>
                <li>• Proactive threat hunting tools</li>
                <li>• Banking-specific threat indicators</li>
              </ul>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
              <h3 className="text-lg font-semibold text-red-900 mb-3">📊 Compliance & Reporting</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• ISO27001, GDPR, PCI DSS, Basel III support</li>
                <li>• Automated compliance reporting</li>
                <li>• Audit trail documentation</li>
              </ul>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
              <h3 className="text-lg font-semibold text-teal-900 mb-3">🔄 Continuous Improvement</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li>• Incident simulation and training</li>
                <li>• Feedback loops for playbook optimization</li>
                <li>• AI-enhanced penetration testing</li>
              </ul>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white mt-6">
            <h3 className="text-xl font-bold mb-3">Use Cases Implemented</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>✓ Monitor privilege changes</div>
              <div>✓ PowerShell command monitoring</div>
              <div>✓ Authentication failure tracking</div>
            </div>
          </Card>
        </div>
      )
    },

    // Slide 7: Besoins Fonctionnels
    {
      title: "Besoins Fonctionnels",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <CheckCircle className="w-12 h-12 text-green-600" />
            <h2 className="text-4xl font-bold text-gray-900">Besoins Fonctionnels</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-green-50 border-green-200">
              <h3 className="text-xl font-semibold text-green-900 mb-4">Detection & Analysis</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Real-time threat detection with ML algorithms</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Data correlation from multiple sources</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Customizable SIEM rules for banking scenarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Threat intelligence feed integration</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">Automated Response</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span>Customizable automation playbooks</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span>Automated incident containment and eradication</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span>Kill/interrupt malicious processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <span>Automated corrective security measures</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-purple-50 border-purple-200">
              <h3 className="text-xl font-semibold text-purple-900 mb-4">Integration & Orchestration</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <span>Integration with firewalls, antivirus, SIEM</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <span>Ticketing system integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <span>Communication channel integration (email, messaging)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                  <span>Seamless data sharing between security tools</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-orange-50 border-orange-200">
              <h3 className="text-xl font-semibold text-orange-900 mb-4">Monitoring & Reporting</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <span>Unified management dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <span>Real-time alerting and notifications</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <span>Compliance reporting (ISO, GDPR, PCI DSS)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <span>Performance metrics and KPI tracking</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-200">
            <h3 className="text-xl font-semibold text-teal-900 mb-4">Training & Simulation</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
                <span>Incident simulation tools for training exercises</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
                <span>Audit mission emulation with realistic attack scenarios</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
                <span>AI-enhanced penetration testing capabilities</span>
              </li>
            </ul>
          </Card>
        </div>
      )
    },

    // Slide 8: Besoins Non-Fonctionnels
    {
      title: "Besoins Non-Fonctionnels",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <Shield className="w-12 h-12 text-indigo-600" />
            <h2 className="text-4xl font-bold text-gray-900">Besoins Non-Fonctionnels</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
              <h3 className="text-xl font-semibold text-indigo-900 mb-4">🔒 Security</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>End-to-end encryption for data at rest and in transit</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>Digital signatures for log and alert integrity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>Cryptographic methods for data confidentiality</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>Secure authentication and authorization mechanisms</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">📈 Scalability</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Handle large volumes of data from diverse sources</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Horizontal and vertical scaling capabilities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Adapt to organizational growth and evolving requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Support for distributed architecture</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <h3 className="text-xl font-semibold text-green-900 mb-4">⚡ Performance</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Real-time threat detection and response</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Low latency for critical security operations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Optimized data processing and correlation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Efficient resource utilization</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
              <h3 className="text-xl font-semibold text-purple-900 mb-4">🔄 Reliability</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>High availability (99.9% uptime)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Fault tolerance and disaster recovery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Automated backup and recovery mechanisms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Redundancy for critical components</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
              <h3 className="text-xl font-semibold text-orange-900 mb-4">📋 Compliance</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>ISO 27001/27002 compliance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>GDPR, PCI DSS, SOX, GLBA adherence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Basel III and SWIFT requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Audit trail and documentation capabilities</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
              <h3 className="text-xl font-semibold text-teal-900 mb-4">🎨 Usability</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Intuitive unified management dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Customizable views and reports</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>User-friendly playbook creation interface</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>Comprehensive training and documentation</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      )
    },

    // Slide 9: Conclusion
    {
      title: "Conclusion",
      type: "content",
      content: (
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <FileText className="w-12 h-12 text-green-600" />
            <h2 className="text-4xl font-bold text-gray-900">Conclusion</h2>
          </div>

          <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="text-3xl font-bold mb-4">Vision Stratégique</h3>
            <p className="text-xl leading-relaxed">
              L'écosystème de réponse aux incidents proposé représente une solution complète et innovante pour sécuriser les organisations bancaires contre les menaces cybernétiques croissantes.
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-green-50 border-green-200">
              <h3 className="text-xl font-semibold text-green-900 mb-4">✅ Avantages Clés</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Détection automatisée des menaces</li>
                <li>• Réponse en temps réel</li>
                <li>• Conformité réglementaire</li>
                <li>• Réduction des coûts opérationnels</li>
                <li>• Amélioration continue</li>
              </ul>
            </Card>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">🎯 Impact Attendu</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Réduction du temps de réponse de 80%</li>
                <li>• Diminution des faux positifs</li>
                <li>• Visibilité complète sur l'infrastructure</li>
                <li>• Protection proactive</li>
                <li>• Conformité garantie</li>
              </ul>
            </Card>

            <Card className="p-6 bg-purple-50 border-purple-200">
              <h3 className="text-xl font-semibold text-purple-900 mb-4">🚀 Prochaines Étapes</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Validation du PoC</li>
                <li>• Déploiement pilote</li>
                <li>• Formation des équipes</li>
                <li>• Tests de pénétration</li>
                <li>• Déploiement complet</li>
              </ul>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 mt-6">
            <h3 className="text-2xl font-semibold text-orange-900 mb-4">Livrables du Projet</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Présentation de l'approche générale</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Étude technique détaillée</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Architecture complète avec solutions</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Planning de travail détaillé</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Rapport d'audit complet</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <span>Documentation et formation</span>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center mt-6">
            <h3 className="text-3xl font-bold mb-4">Merci de votre attention!</h3>
            <p className="text-xl">Gérance Informatique (GI)</p>
            <p className="text-lg mt-2">Next-Generation Security Operations Center</p>
          </Card>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Presentation Area */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Slide Content */}
          <div className="min-h-[600px] p-12 bg-white text-gray-900">
            {slides[currentSlide].content}
          </div>

          {/* Navigation Controls */}
          <div className="bg-gray-800 px-8 py-4 flex items-center justify-between">
            <Button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Précédent
            </Button>

            <div className="flex items-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-blue-500 w-8'
                      : 'bg-gray-500 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-white text-sm">
                {currentSlide + 1} / {slides.length}
              </span>
              <Button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                variant="outline"
                className="flex items-center gap-2"
              >
                Suivant
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Slide Thumbnails */}
        <div className="mt-8 grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`p-3 rounded-lg text-xs text-center transition-all ${
                index === currentSlide
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <div className="font-semibold mb-1">{index + 1}</div>
              <div className="truncate">{slide.title}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IncidentResponsePresentation;
