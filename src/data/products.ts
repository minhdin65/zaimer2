export type Product = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  category: 'loan' | 'tool' | 'education';
};

export const products: Product[] = [
  {
    id: 'short-term-microloan',
    name: 'Short-term microloan',
    shortDescription: 'Small amounts for urgent needs, with short repayment terms.',
    description: 'Designed for one-off emergencies or temporary cash shortfalls. You receive a small amount and repay it over a short period, typically from a few days to a few weeks. The process is fully online with quick verification and same-day transfer when approved.',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Short-term microloan concept',
    category: 'loan',
    features: [
      'Small loan amounts suited to immediate needs',
      'Short repayment terms (days to weeks)',
      'Fully online application and verification',
      'Fast decision and same-day transfer when eligible'
    ]
  },
  {
    id: 'installment-loan',
    name: 'Installment loan',
    shortDescription: 'Larger amounts repaid in fixed monthly installments.',
    description: 'For larger, planned expenses that you prefer to repay over time. You borrow a set amount and repay it in fixed installments over several months. Terms and eligibility depend on your profile and the lender’s conditions.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Installment loan and repayment plan',
    category: 'loan',
    features: [
      'Larger amounts with longer terms',
      'Fixed monthly installments',
      'Clear repayment schedule',
      'Online application and management'
    ]
  },
  {
    id: 'first-time-borrower',
    name: 'First-time borrower',
    shortDescription: 'Products and guidance for new borrowers.',
    description: 'If you are new to online lending, this option offers a simple entry point with clear terms and step-by-step support. Loan limits may be lower at first, with the possibility to access higher amounts as you build a positive repayment history.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'First-time borrower and guidance',
    category: 'loan',
    features: [
      'Simplified application for new users',
      'Clear terms and explanations',
      'Step-by-step guidance',
      'Build history for future eligibility'
    ]
  },
  {
    id: 'loan-calculator',
    name: 'Loan calculator',
    shortDescription: 'Estimate repayment amounts before you apply.',
    description: 'Use our free loan estimator to see approximate repayment amounts based on loan size and term. This is for information only; actual terms are set by the lender after you apply. Helps you plan and compare options.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Loan calculator and estimation',
    category: 'tool',
    features: [
      'Estimate repayment by amount and term',
      'No obligation, for information only',
      'Available on our website',
      'Helps you plan before applying'
    ]
  },
  {
    id: 'financial-education',
    name: 'Financial education',
    shortDescription: 'Articles and guides on responsible borrowing.',
    description: 'We provide clear, neutral articles on how online loans work, how to compare offers, and how to borrow responsibly. No sales pitch—just information to help you make informed decisions and protect your financial health.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Financial education and reading',
    category: 'education',
    features: [
      'Guides on microloans and eligibility',
      'Tips for responsible borrowing',
      'Comparison and decision-making',
      'Updated regularly'
    ]
  }
];
