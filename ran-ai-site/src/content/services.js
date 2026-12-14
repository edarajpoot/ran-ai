// Services: shown as cards on the home page and in full on /services.
// slug:     used in links, e.g. /services#ai-strategy-consulting
// icon:     an icon listed in src/components/ui/Icon.jsx
// tagline:  short coloured line under the title
// short:    one sentence for the home page card
// features: checklist shown on the card and the services page
// description, tech: extra detail shown on /services

export const services = [
  {
    slug: 'ai-strategy-consulting',
    icon: 'Lightbulb',
    title: 'AI Strategy & Consulting',
    tagline: 'Transform vision into action',
    short: 'Define your AI roadmap, align with goals, and drive measurable business outcomes.',
    description:
      'Before any code is written, we help you decide where AI will pay off. We assess your data and processes, find the use cases with the clearest return, and turn them into a practical roadmap your leadership can approve.',
    features: [
      'AI readiness assessment',
      'Business use case identification',
      'AI roadmap planning',
      'Data strategy alignment',
      'ROI-driven implementation',
    ],
    tech: ['Workshops', 'Data audits', 'Cost modelling', 'Proof of concept'],
  },
  {
    slug: 'custom-ai-development',
    icon: 'Code',
    title: 'Custom AI Development',
    tagline: 'Built for your business',
    short: 'Design and build AI models and applications tailored to your data, workflows and goals.',
    description:
      'Off-the-shelf tools rarely fit how your business really works. We design, train and deploy AI systems around your own data and processes, with the security, accuracy and reliability enterprise use demands.',
    features: [
      'Custom machine learning models',
      'LLM-powered applications',
      'Fine-tuning on your own data',
      'Secure, private deployment',
      'Testing, monitoring and retraining',
    ],
    tech: ['Python', 'PyTorch', 'OpenAI', 'Anthropic', 'LangChain', 'Azure AI'],
  },
  {
    slug: 'intelligent-automation',
    icon: 'Workflow',
    title: 'Intelligent Automation',
    tagline: 'Work smarter, not harder',
    short: 'Automate repetitive tasks and complex workflows so your team can focus on high-value work.',
    description:
      'We find the manual, repetitive work slowing your teams down and hand it to AI agents and automated workflows — from processing documents and emails to updating systems — with people kept in the loop where it matters.',
    features: [
      'Workflow analysis and redesign',
      'AI agents for multi-step tasks',
      'Document and invoice processing',
      'Email and ticket triage',
      'Human-in-the-loop approvals',
    ],
    tech: ['LLM agents', 'Python', 'n8n', 'Power Automate', 'OCR'],
  },
  {
    slug: 'enterprise-integration',
    icon: 'Puzzle',
    title: 'Enterprise Integration',
    tagline: 'Connect AI to everything',
    short: 'Plug AI into the systems you already use, without disrupting how your teams work.',
    description:
      'AI only delivers value when it works with your existing tools. We connect AI to your CRM, ERP, databases and internal apps through secure APIs, so insights and automation appear right where your people already work.',
    features: [
      'CRM and ERP integration',
      'Secure APIs and connectors',
      'Data pipelines and syncing',
      'Single sign-on and access control',
      'Legacy system modernisation',
    ],
    tech: ['REST & GraphQL', 'Salesforce', 'SAP', 'Microsoft 365', 'PostgreSQL', 'Kafka'],
  },
  {
    slug: 'predictive-analytics',
    icon: 'ChartNoAxesCombined',
    title: 'Predictive Analytics',
    tagline: 'See what comes next',
    short: 'Turn your data into forecasts and insights that guide smarter, faster decisions.',
    description:
      'We build models that learn from your historical data to forecast demand, spot risks and reveal opportunities early — delivered as clear dashboards and alerts your decision-makers can act on.',
    features: [
      'Demand and sales forecasting',
      'Risk and fraud detection',
      'Customer churn prediction',
      'Interactive dashboards',
      'Automated reports and alerts',
    ],
    tech: ['Python', 'scikit-learn', 'BigQuery', 'Power BI', 'Snowflake'],
  },
  {
    slug: 'conversational-ai',
    icon: 'MessageCircle',
    title: 'Conversational AI',
    tagline: 'Always-on customer engagement',
    short: 'Chatbots and voice assistants that answer customers and staff accurately, 24/7.',
    description:
      'We build assistants that understand questions in natural language, answer from your own knowledge base and hand over to a person when needed — on your website, WhatsApp, Slack or phone lines, in English, Urdu and more.',
    features: [
      'AI chatbots and virtual assistants',
      'Answers grounded in your documents',
      'WhatsApp, web and Slack channels',
      'Multilingual support',
      'Seamless hand-off to human agents',
    ],
    tech: ['OpenAI', 'Anthropic', 'WhatsApp API', 'Vector databases', 'Twilio'],
  },
]

export const faqs = [
  {
    question: 'How much does a project cost?',
    answer:
      'It depends on scope. After a short call we send a written estimate with a fixed price or a monthly team cost, so you know the budget before any work starts.',
  },
  {
    question: 'How long does it take?',
    answer:
      'A focused MVP usually takes 6–12 weeks. Larger platforms are delivered in stages, with something usable every few weeks.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do. All source code, designs and accounts are handed over to you.',
  },
  {
    question: 'Can you work with our existing team or code?',
    answer: 'Yes. We regularly join existing projects, review the current code and work alongside in-house developers.',
  },
  {
    question: 'Is our data safe with AI tools?',
    answer:
      'We design AI features so your data stays private: we use enterprise API terms that exclude training on your data, or deploy models in your own cloud when required.',
  },
]
