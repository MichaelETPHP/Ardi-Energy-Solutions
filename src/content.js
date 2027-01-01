// Business facts used by the page, the structured data and the contact form.
export const company = {
  name: 'Ardi Energy Solutions',
  nameAm: 'አርዲ ኢነርጂ ሶልዩሽንስ',
  email: 'ardienergysolutions97@gmail.com',
  phone: { label: '+251 11 810 2143', href: 'tel:+251118102143' },
  mobile: { label: '+251 92 323 9898', href: 'tel:+251923239898' },
  telegram: 'https://t.me/ardienergysolutions',
  address:
    'MEZID Plaza, 3rd floor, Office 300, behind the School of Commerce, Mexico, Addis Ababa, Ethiopia',
  hours: 'Monday to Friday, 8:00 AM to 6:00 PM',
}

// Santa hat on the header logo and falling snow. Set to false after the holidays.
export const holidayMode = true

// TODO: YouTube ID of Ardi's own power factor TV video, e.g. 'dQw4w9WgXcQ' from
// youtube.com/watch?v=dQw4w9WgXcQ. While empty the card says it is coming soon.
export const pfcYoutubeId = ''

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/ev-corner/', label: 'EV Corner' },
  { href: '/#products', label: 'Products' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
]

export const evServices = [
  {
    title: 'Site and load assessment',
    text: 'We check your existing supply, panel and cable capacity to see what charging load the site can carry.',
  },
  {
    title: 'EV charger installation',
    text: 'Mounting, dedicated circuit, cabling and connection of the charger for homes, offices and commercial sites.',
  },
  {
    title: 'Panel and supply upgrades',
    text: 'Distribution board work, and transformer or MV and LV supply where the site needs more power.',
  },
  {
    title: 'Protection and earthing',
    text: 'Correctly rated breakers, earth leakage protection and earthing for each charging circuit.',
  },
  {
    title: 'Testing and commissioning',
    text: 'Circuit tests and a supervised first charge before the installation is handed over.',
  },
  {
    title: 'Maintenance and repair',
    text: 'Inspection, fault finding and repair of charging circuits and their supply.',
  },
]

export const evFaq = [
  {
    q: 'What is EV Corner?',
    a: 'EV Corner is the electric vehicle charging service of Ardi Energy Solutions, an electromechanical contractor and supplier in Addis Ababa, Ethiopia.',
  },
  {
    q: 'Can my home or building support an EV charger?',
    a: 'It depends on your incoming supply, the free capacity in your panel and the size of the charger. A site and load assessment answers this before you buy equipment.',
  },
  {
    q: 'What if my supply is too small?',
    a: 'Options include a smaller charger, a panel upgrade or a larger supply. We also build distribution panels and install transformers, so the same team can do that work.',
  },
  {
    q: 'How do I book an EV Corner visit?',
    a: 'Call +251 92 323 9898, message us on Telegram, or send the contact form on this site.',
  },
]

export const services = [
  {
    title: 'EV Corner: vehicle charging',
    quote: 'EV charger installation',
    text: 'Charging installations for electric vehicles, from the first load check to maintenance.',
    items: evServices.map((s) => s.title),
    link: { href: '/ev-corner/', label: 'See EV Corner' },
  },
  {
    title: 'Distribution line construction',
    quote: 'Distribution line construction',
    text: 'MV and LV line construction, installation, testing and commissioning.',
    items: [
      'Overhead line construction',
      'Underground line installation',
      'Distribution transformer erection',
      'Compact transformer installation',
      'Testing and commissioning',
      'Quality inspection and certification',
    ],
  },
  {
    title: 'Substation works',
    quote: 'Substation works',
    text: 'Substation construction, installation and maintenance.',
    items: [
      'Substation construction',
      'Compact substation installation',
      'Net-station implementation',
      'Equipment installation',
      'Testing and commissioning',
      'Maintenance and upgrades',
    ],
  },
  {
    title: 'Electrical design',
    quote: 'Electrical design',
    text: 'System design for power distribution networks.',
    items: [
      'Power system design and analysis',
      'Single line diagrams',
      'Load calculations and system sizing',
      'Protection system design',
      'Network planning and optimization',
      'Technical documentation',
    ],
  },
  {
    title: 'Cable systems',
    quote: 'Cable systems, joints and termination',
    text: 'Cable installation, jointing and routing.',
    items: [
      'Cable joint installation',
      'Cable termination',
      'Cable tray installation',
      'Cable routing and management',
      'Testing and certification',
      'Maintenance and repairs',
    ],
  },
  {
    title: 'Metering and instrumentation',
    quote: 'Metering and instrumentation',
    text: 'Installation and calibration of electrical measurement equipment.',
    items: [
      'KWHM meter installation',
      'Current transformer (CT) setup',
      'Voltage transformer (VT) installation',
      'Calibration',
      'Testing and certification',
      'Maintenance and monitoring',
    ],
  },
  {
    title: 'Project consulting and management',
    quote: 'Project consulting and management',
    text: 'Consulting and project management for electrical infrastructure.',
    items: [
      'Project planning and feasibility studies',
      'Technical specifications and documentation',
      'Timeline and resource management',
      'Quality control and assurance',
      'Risk assessment and mitigation',
      'Supervision and coordination',
    ],
  },
]

export const products = {
  distribution: [
    {
      name: 'Transformers and switchgear',
      items: [
        'Distribution transformers (11kV/0.4kV)',
        'Power transformers',
        'Ring main units (RMU)',
        'Switchgear panels',
        'Compact substations',
        'Load break switches',
      ],
    },
    {
      name: 'Distribution line components',
      items: [
        'Dropout fuse arresters',
        'Pin and post insulators',
        'Cross arms and tie-straps',
        'Collars and long bolts',
        'Pillars and support structures',
        'Conductor accessories',
      ],
    },
    {
      name: 'Protection and control',
      items: [
        'HRC fuses and fuse bases',
        'Bus bars and busbar systems',
        'Protection relays',
        'Current transformers (CT)',
        'Voltage transformers (VT)',
        'Metering equipment',
      ],
    },
    {
      name: 'Cables and conductors',
      items: [
        'MV power cables (11kV, 33kV)',
        'LV power cables',
        'Control cables',
        'Aluminum conductors',
        'Copper conductors',
        'Cable accessories',
      ],
    },
    {
      name: 'Consumables and gases',
      items: [
        'Transformer oil (mineral and synthetic)',
        'Power factor correctors (PFC)',
        'SF6 gas for switchgear',
        'Insulating materials',
        'Lubricants and greases',
        'Cleaning compounds',
      ],
    },
  ],
  tools: [
    {
      name: 'Safety equipment',
      items: [
        'Electrical safety gloves (Class 0-4)',
        'Electrical safety boots',
        'Heel mats and insulating mats',
        'Safety helmets and face shields',
        'Arc flash protection suits',
        'Safety harnesses and lanyards',
      ],
    },
    {
      name: 'Testing and measurement',
      items: [
        'MV and LV voltage detectors',
        'Ground fault detectors',
        'Digital multimeters',
        'Insulation testers (Meggers)',
        'Phase sequence testers',
        'Cable fault locators',
      ],
    },
    {
      name: 'Cable tools',
      items: [
        'Cable cutters and strippers',
        'Crimping tools and dies',
        'Cable pulling equipment',
        'Cable jointing kits',
        'Termination tools',
        'Cable testing equipment',
      ],
    },
    {
      name: 'Installation tools',
      items: [
        'Torque wrenches and drivers',
        'Terminal crimping tools',
        'Wire strippers and cutters',
        'Cable tray tools',
        'Transformer lifting equipment',
        'Specialized hand tools',
      ],
    },
  ],
}

export const projects = [
  {
    title: 'Addis Ababa MV and LV Electric Rehabilitation Project',
    client: 'POWER CHINA',
    duration: '18 months',
    team: '25 engineers',
    year: '2023',
    text: 'Rehabilitation of medium and low voltage infrastructure across Addis Ababa, including transformer upgrades, distribution network improvements and smart grid implementation.',
    highlights: [
      'Upgraded 150+ transformers',
      'Installed smart metering systems',
      'Improved grid reliability by 40%',
      'Reduced power losses by 25%',
    ],
  },
  {
    title: 'MOHA Soft Drinks S.C. manufacturing facility',
    client: 'MOHA Soft Drinks',
    duration: '12 months',
    team: '18 engineers',
    year: '2023',
    text: 'Electrical system design and installation for the manufacturing facility, including power distribution, lighting and automation systems.',
    highlights: [
      'Factory automation systems',
      'Energy-efficient lighting design',
      'Backup power systems',
      'Production line integration',
    ],
  },
]

// Choices in the quote form. Links with data-quote="<value>" preselect one.
export const quoteServices = [
  'EV charger installation',
  'Power factor correction',
  'Distribution panel boards',
  'Distribution line construction',
  'Substation works',
  'Transformer oil treatment',
  'SF6 gas refilling',
  'Cable systems, joints and termination',
  'Electrical design',
  'Metering and instrumentation',
  'Project consulting and management',
  'Equipment and tools supply',
  'Other',
]
