export const en = {
  common: {
    appName: 'Osool',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    toggleLanguage: 'AR',
  },
  login: {
    title: 'Sign In to Osool',
    emailLabel: 'Work Email',
    passwordLabel: 'Password',
    forgotPassword: 'Forgot Password?',
    submit: 'Sign In',
    noAccount: 'Don\'t have an account?',
    requestAccess: 'Request Access',
    encryptionNote: '256-bit Encryption Secure',
  },
  register: {
    title: 'Initialize Account',
    fullNameLabel: 'Full Name',
    emailLabel: 'Business Email',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm Password',
    submit: 'Create Account',
    haveAccount: 'Already have an account?',
    signIn: 'Sign In',
    privacyNote: 'Your data remains private and is never shared with third parties.',
    termsLabel: 'I agree to the Terms of Service & Privacy Policy',
  },
  resetPassword: {
    title: 'Account Recovery',
    instruction: 'Enter the email associated with your portfolio to receive recovery instructions.',
    emailLabel: 'Work Email',
    submit: 'Send Recovery Instructions',
    backToLogin: 'Return to Login',
    successMessage: 'If an account exists for this email, instructions have been sent.',
  },
  dashboard: {
    title: 'Financial Intelligence Dashboard',
  },
  home: {
    hero: {
      title: 'Total Visibility for Private Wealth & Business Assets.',
      subtitle: 'A single source of truth for complex ownership structures. Osool normalizes fragmented data into actionable intelligence for business owners and family offices.',
      getStarted: 'Get Started',
      signIn: 'Sign In',
    },
    methodology: {
      title: 'The Methodology',
      subtitle: 'Intelligence built on transparency, not black boxes.',
      steps: {
        ingestion: {
          title: 'Ingestion',
          desc: 'Direct integration with bank APIs, ERP systems, and legal documentation to capture raw data at the source.',
        },
        normalization: {
          title: 'Normalization',
          desc: 'Standardizing disparate currencies, asset classes, and legal structures into a unified data model.',
        },
        intelligence: {
          title: 'Intelligence',
          desc: 'The resulting clean data layer provides a verified foundation for reporting and strategic decision-making.',
        },
      },
    },
    assetCoverage: {
      title: 'Asset Coverage',
      subtitle: 'Engineered for the complexity of private holdings.',
      assets: [
        'Private Equity', 'Venture Capital', 'Real Estate', 'Operating Companies',
        'Luxury Assets', 'Fixed Income', 'Digital Assets', 'Family Trusts'
      ],
    },
    governance: {
      title: 'Governance & Control',
      subtitle: 'You are the architect of access.',
      desc: 'Granular, role-based access control allows you to manage visibility across your entire portfolio. Grant specific permissions to advisors, partners, or family members on an entity-by-entity basis.',
      list: [
        'Entity-level permissioning',
        'Audit logs for all data access',
        'Multi-signature approval workflows'
      ],
      viz: 'Access Control Interface Visualization',
    },
    security: {
      title: 'Data Sovereignty & Security',
      desc: 'Your data is encrypted with AES-256 at rest and TLS 1.3 in transit. We maintain a strict zero-knowledge architecture regarding your sensitive financial details. Osool does not monetize client data; your information remains your exclusive property.',
      aes: 'AES-256',
      soc2: 'SOC2 COMPLIANT',
    },
    reporting: {
      title: 'The Output',
      subtitle: 'High-density reporting for high-stakes decisions.',
      items: [
        {
          title: 'Consolidated Net Worth',
          desc: 'Real-time valuation across all entities, currencies, and asset classes.',
        },
        {
          title: 'Liquidity Analysis',
          desc: 'Projected cash flows and exit timelines for illiquid private holdings.',
        },
        {
          title: 'Exposure Heatmaps',
          desc: 'Identify concentration risks by geography, sector, or counterparty.',
        },
        {
          title: 'Tax & Compliance',
          desc: 'Automated data preparation for jurisdictional reporting requirements.',
        },
      ],
    },
    footer: {
      desc: 'The private asset intelligence platform for the modern business owner.',
      platform: 'Platform',
      support: 'Support',
      links: {
        docs: 'Documentation',
        contact: 'Contact',
        security: 'Security',
      },
    },
  },
};
