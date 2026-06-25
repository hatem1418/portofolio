var SiteData = {
  portfolioFilters: [
    { label: 'All', filter: '*', title: 'Show all projects' },
    { label: 'Networking', filter: '.networking', title: 'Network infrastructure and security projects' },
    { label: 'System Admin', filter: '.systemadmin', title: 'System administration and virtualization projects' },
    { label: 'Web Development', filter: '.webdev', title: 'Web development and e-commerce projects' },
    { label: 'Research', filter: '.research', title: 'Research and academic projects' }
  ],

  portfolioItems: [
    {
      categories: 'networking systemadmin',
      href: '#',
      img: 'images/Network-Operating-System-datascientest-1024x585.jpg',
      alt: 'Network Operations',
      title: 'Network Operations',
      description: 'Monitored and maintained network infrastructure (routers, switches, firewalls), ensuring 99.9% uptime with security best practices.'
    },
    {
      categories: 'systemadmin webdev',
      href: '#',
      img: 'images/vm_lifecycle07_a.png',
      alt: 'VM Management',
      title: 'VM Management',
      description: 'Built and managed VMware virtual machines, deploying software and maintaining systems.'
    },
    {
      categories: 'webdev',
      href: 'https://matager-website.com',
      img: 'images/WordPress-Ecommerce-Website-OG.jpg',
      alt: 'E-Commerce Site',
      title: 'Matager E-Commerce Site',
      description: 'Developed full-featured WordPress e-commerce platform with multiple payment methods.'
    },
    {
      categories: 'research networking',
      href: '#',
      img: 'images/collective-education-.jpg',
      alt: 'Research Coordination',
      title: 'Research Coordination',
      description: 'Collaborated on space-related research initiatives using remote sensing applications at General Organization of Remote Sensing.'
    },
    {
      categories: 'systemadmin',
      href: '#',
      img: 'images/original-606.jpg',
      alt: 'IT Support Projects',
      title: 'IT Support Projects',
      description: 'Provided enterprise IT support, troubleshooting hardware, software, and network issues using AI tools for faster resolution.'
    },
    {
      categories: 'webdev research',
      href: '#',
      img: 'images/transformacion-educacion.png',
      alt: 'Graduation Projects',
      title: 'Graduation Projects Mentoring',
      description: 'Mentored projects like IoT Smart Home, Traffic Controller, and Online Exam System using programming and electronics.'
    }
  ],

  certFilters: [
    { label: 'All', filter: '*', title: 'Show all certifications' },
    { label: 'Networking', filter: '.networking', title: 'Networking and cybersecurity certifications' },
    { label: 'Programming', filter: '.programming', title: 'Programming and development certifications' },
    { label: 'AI', filter: '.ai', title: 'AI and generative technologies certifications' },
    { label: 'Project Management', filter: '.projectmgmt', title: 'Project management and IT support certifications' }
  ],

  certItems: [
    {
      categories: 'networking projectmgmt',
      href: '#',
      img: 'images/cert/The Bits and Bytes of Computer Networking-1.jpg',
      alt: 'The Bits and Bytes of Computer Networking',
      title: 'The Bits and Bytes of Computer Networking',
      description: 'Google | 2025'
    },
    {
      categories: 'programming',
      href: '#',
      img: 'images/cert/Node.js Backend Basics with Best Practices-1.jpg',
      alt: 'Node.js Backend Basics with Best Practices',
      title: 'Node.js Backend Basics with Best Practices',
      description: 'Deprecated Guided Projects | 2024'
    },
    {
      categories: 'networking projectmgmt',
      href: '#',
      img: 'images/cert/Introduction to Networking and Storage-1.jpg',
      alt: 'Introduction to Networking and Storage',
      title: 'Introduction to Networking and Storage',
      description: 'IBM | 2024'
    },
    {
      categories: 'projectmgmt',
      href: '#',
      img: 'images/cert/Introduction to Project Management-1.jpg',
      alt: 'Introduction to Project Management',
      title: 'Introduction to Project Management',
      description: 'Coursera | 2024'
    },
    {
      categories: 'ai',
      href: '#',
      img: 'images/cert/Introduction to Generative AI-1.jpg',
      alt: 'Introduction to Generative AI',
      title: 'Introduction to Generative AI',
      description: 'Google Cloud | 2023'
    },
    {
      categories: 'programming',
      href: '#',
      img: 'images/cert/Crash Course on Python-1.jpg',
      alt: 'Crash Course on Python',
      title: 'Crash Course on Python',
      description: 'Google via Coursera | 2023'
    },
    {
      categories: 'programming',
      href: '#',
      img: 'images/cert/Introduction to Back-End Development-1.jpg',
      alt: 'Introduction to Back-End Development',
      title: 'Introduction to Back-End Development',
      description: 'Meta via Coursera | 2023'
    },
    {
      categories: 'networking',
      href: '#',
      img: 'images/cert/Cybersecurity and Its Ten Domains-1.jpg',
      alt: 'Cybersecurity and its Ten Domains',
      title: 'Cybersecurity and its Ten Domains',
      description: 'University System of Georgia via Coursera | 2022'
    },
    {
      categories: 'networking projectmgmt',
      href: '#',
      img: 'images/cert/Cybersecurity Job Search and Interviews-1.jpg',
      alt: 'Cybersecurity Job Search and Interviews',
      title: 'Cybersecurity Job Search and Interviews',
      description: 'University System of Georgia via Coursera | 2022'
    },
    {
      categories: 'networking',
      href: '#',
      img: 'images/cert/Network Security-1.jpg',
      alt: 'Network Security',
      title: 'Network Security',
      description: '(ISC)\u00B2 via Coursera | 2022'
    }
  ],

  skills: [
    { label: 'System Administration', value: 85 },
    { label: 'AI Tools & Productivity', value: 90 },
    { label: 'Programming (Python, Java, C++)', value: 85 },
    { label: 'Web Development & E-Commerce', value: 80 },
    { label: 'Systems & Networking', value: 85 },
    { label: 'QA & Project Management', value: 80 },
    { label: 'Soft Skills (Communication, Decision-Making)', value: 90 },
    { label: 'SEO', value: 75 },
    { label: 'Flutter', value: 50 },
    { label: 'Network Security', value: 80 },
    { label: 'Cloud Technologies', value: 70 }
  ],

  workCards: [
    {
      icon: 'fa-link',
      title: 'System Administration',
      description: 'Built and managed VMware virtual machines, configured Active Directory, and maintained systems'
    },
    {
      icon: 'fa-flash',
      title: 'Web Development',
      description: 'Developed e-commerce sites using WordPress and Shopify, with HTML5, CSS3, JavaScript, and MySQL'
    },
    {
      icon: 'fa-dashboard',
      title: 'QA & Project Management',
      description: 'Conducted QA testing using Jira and Agile/Scrum, mentored graduation projects in programming and electronics'
    }
  ],

  socialLinks: [
    {
      platform: 'facebook',
      icon: 'fa-facebook',
      href: 'https://www.facebook.com/profile.php?id=100081910684340',
      heading: 'Follow me on',
      label: 'Social Facebook',
      delay: '0.3s'
    },
    {
      platform: 'linkedin',
      icon: 'fa-linkedin',
      href: 'https://www.linkedin.com/in/raeef-alkhadour',
      heading: 'Connect on',
      label: 'LinkedIn',
      delay: '0.6s'
    },
    {
      platform: 'whatsapp',
      icon: 'fa-whatsapp',
      href: 'https://wa.me/+963945811991',
      heading: 'Message me on',
      label: 'WhatsApp',
      delay: '0.9s'
    }
  ]
};
