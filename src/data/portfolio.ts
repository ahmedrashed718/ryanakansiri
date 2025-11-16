import type { PortfolioContent } from '../types/portfolio'

export const portfolioContent: PortfolioContent = {
  hero: {
    eyebrow: '',
    name: 'Rayan Abbas Alansari',
    role: 'Cybersecurity & IT Student',
    description:
      'Striving to build a strong future in cybersecurity and IT by achieving professional excellence, expanding hands-on experience in ethical hacking, penetration testing, and system security, and collaborating with teams to protect digital environments. Currently pursuing a diploma in Cybersecurity & IT to deepen both practical and academic expertise.',
    primaryAction: {
      label: 'Contact Me',
      href: '#contact',
    },
    secondaryAction: {
      label: 'Download Resume',
      href: '/Rayan-Abbas-Alansari-CV.pdf',
      download: 'Rayan-Abbas-Alansari-CV.pdf',
    },
  },
  experience: [
    {
      role: 'Current Role Title',
      company: 'Current Company Name',
      period: '2022 – Present',
      location: 'Riyadh, Saudi Arabia',
      summary:
        'Brief description of your current responsibilities, focus areas, and core contributions to the team.',
      achievements: [
        'Key achievement highlighting measurable impact or improvement you delivered.',
        'Another achievement that showcases collaboration, leadership, or innovation.',
      ],
    },
    {
      role: 'Previous Role Title',
      company: 'Previous Company',
      period: '2019 – 2022',
      location: 'Dubai, United Arab Emirates',
      summary: 'Short paragraph summarizing the scope of work, team structure, and technologies used.',
      achievements: [
        'Achievement or responsibility that demonstrates problem-solving skills.',
        'Achievement that reflects leadership, mentorship, or cross-functional collaboration.',
      ],
    },
  ],
  skills: [
    {
      title: 'Core Technical Skills',
      skills: [
        'Computer operations and system navigation',
        'Microsoft Office (Word, Excel, PowerPoint, Outlook)',
        'Operating Systems: Windows, Linux (Kali, Ubuntu)',
        'Terminal usage and shell commands in Linux',
        'System configuration & virtual network setup',
        'Basic scripting in Bash and Python',
      ],
    },
    {
      title: 'Security & Networking Tools',
      skills: [
        'Oracle VirtualBox (Virtualization and lab setup)',
        'Kali Linux (Security tools, penetration testing)',
        'Metasploit, Nmap, Wireshark, Burp Suite',
        'Cisco Packet Tracer (network simulation)',
      ],
    },
    {
      title: 'Soft Skills',
      skills: [
        'Strong communication and interpersonal skills',
        'High adaptability and flexibility',
        'Effective under pressure and tight deadlines',
        'Critical thinking and problem-solving',
        'Team-oriented mindset with leadership potential',
        'Negotiation and conflict resolution abilities',
      ],
    },
  ],
  projects: [
    {
      name: 'Internal Network Penetration Lab',
      description:
        'Simulated an internal corporate network using VirtualBox and Kali Linux VMs. Performed reconnaissance, Nmap scanning, service enumeration, and exploited discovered vulnerabilities with Metasploit.',
      link: '',
      tags: ['Kali Linux', 'Metasploit', 'Nmap', 'VirtualBox'],
      highlight: 'Documented the complete attack chain from reconnaissance to exploitation with recommended remediation steps.',
    },
    {
      name: 'Network Simulation with Cisco Packet Tracer',
      description:
        'Designed and configured enterprise-grade network topologies using Cisco Packet Tracer, including routers, switches, VLANs, and end devices to simulate real-world scenarios.',
      link: '',
      tags: ['Cisco Packet Tracer', 'Routing', 'Switching', 'VLAN'],
      highlight: 'Completed multiple routing policy and VLAN configuration scenarios while validating network readiness.',
    },
    {
      name: 'Python Security Tools',
      description:
        'Developed custom Python scripts to automate brute-force attempts and port scanning activities, supporting faster internal security lab operations.',
      link: '',
      tags: ['Python', 'Security Automation', 'Port Scanning'],
      highlight: 'Reduced repetitive security testing time by more than 40% through tailored automation workflows.',
    },
  ],
  education: [
    {
      degree: 'Diploma in Cybersecurity and Information Technology (In Progress)',
      institution: 'Academy of Learning',
      period: 'Expected Graduation: End of 2025',
      description:
        'Specialized diploma program focused on building technical and practical capabilities in cybersecurity and information systems.',
    },
    {
      degree: 'High School Diploma',
      institution: 'Alqimma Private Secondary School',
      period: 'GPA: 93.57% with Honors',
      description:
        'Graduated with honors while participating in activities that strengthened leadership and teamwork skills.',
    },
  ],
  languages: [
    {
      name: 'Arabic',
      proficiency: 'Native',
    },
    {
      name: 'English',
      proficiency: 'Advanced',
    },
  ],
  certifications: [
    {
      id: 'iso-iec-27001-lead-auditor-2025',
      title: 'ISO/IEC 27001:2022 Lead Auditor',
      issuer: 'Professional Training Program',
      year: 'June 25, 2025',
      imageUrl: '/certifications/ISOIEC 270012022 Lead Auditor (June 25, 2025).jpg',
      description:
        'Comprehensive training focused on leading information security audits aligned with ISO/IEC 27001:2022 controls and governance.',
    },
    {
      id: 'comptia-security-plus-course',
      title: 'CompTIA Security+ (20-hour course)',
      issuer: 'Professional Training Program',
      year: '2025',
      imageUrl: '/certifications/CompTIA Security+ (20-hour course).jpg',
      description:
        'Intensive 20-hour preparation covering foundational cybersecurity concepts, risk management, and defensive best practices.',
    },
    {
      id: 'cyber-hacker-certified-chc',
      title: 'Cyber Hacker Certified (CHC)',
      issuer: 'Professional Training Program',
      year: '2025',
      imageUrl: '/certifications/Cyber Hacker Certified (CHC) (20-hour course).jpg',
      description:
        '20-hour ethical hacking program exploring vulnerability assessment, exploitation methodologies, and remediation techniques.',
    },
    {
      id: 'cyber-web-certified-cwc',
      title: 'Cyber Web Certified (CWC)',
      issuer: 'Professional Training Program',
      year: '2025',
      imageUrl: '/certifications/Cyber Web Certified (CWC) (20-hour course).jpg',
      description:
        '20-hour specialization in securing modern web applications, including OWASP Top 10 threats and defensive coding strategies.',
    },
    {
      id: 'cyber-linux-course',
      title: 'Cyber Linux (20-hour course)',
      issuer: 'Professional Training Program',
      year: '2025',
      imageUrl: '/certifications/Cyber Linux (20-hour course).jpg',
      description:
        'Hands-on Linux cybersecurity lab emphasizing system hardening, privilege management, and command-line operations.',
    },
    {
      id: 'cyber-python-course',
      title: 'Cyber Python (16-hour course)',
      issuer: 'Professional Training Program',
      year: '2025',
      imageUrl: '/certifications/Cyber Python (16-hour course).jpg',
      description:
        '16-hour track on automation for cybersecurity tasks using Python, including scripting for reconnaissance and analysis.',
    },
    {
      id: 'cyber-forensics-bootcamp-2020',
      title: 'Cyber Forensics Bootcamp',
      issuer: 'Professional Training Program',
      year: 'Oct 4 – Oct 29, 2020',
      imageUrl: '/certifications/Cyber Forensics Bootcamp (Oct 4 – Oct 29, 2020).jpg',
      description:
        'Bootcamp covering digital evidence handling, forensic imaging, and incident response workflows.',
    },
    {
      id: 'computer-hacking-forensic-investigation-chfi',
      title: 'Computer Hacking Forensic Investigation (CHFI)',
      issuer: 'Professional Training Program',
      year: '2020',
      imageUrl: '/certifications/Computer Hacking Forensic Investigation (CHFI).jpg',
      description:
        'Specialized coursework in forensic investigation methodologies, data recovery, and reporting practices.',
    },
    {
      id: 'criminal-investigation-camp-osint',
      title: 'Criminal Investigation Camp (OSINT Professional)',
      issuer: 'Professional Training Program',
      year: '2020',
      imageUrl: '/certifications/Criminal Investigation Camp (OSINT Professional).jpg',
      description:
        'Immersive program focusing on open-source intelligence gathering, analysis, and ethical use in investigations.',
    },
    {
      id: 'cyber-bootcamp-level-1-2020',
      title: 'Cyber Bootcamp - Level 1',
      issuer: 'Professional Training Program',
      year: 'June 21 – July 23, 2020',
      imageUrl:
        '/certifications/Cyber Bootcamp - Level 1 (June 21 – July 23, 2020) (2).jpg',
      description:
        'Introductory cybersecurity bootcamp delivering fundamentals of network defense, threat awareness, and security operations.',
    },
  ],
  contact: {
    headline: 'Let’s Build Something Secure',
    description:
      'Whether you are seeking collaboration, require consultation, or simply want to exchange knowledge, feel free to reach out.',
    email: 'rayanalansari.1@gmail.com',
    phone: '+966 55 887 8640',
    address: 'Eastern Province, Saudi Arabia',
    links: [
      {
        type: 'linkedin',
        label: 'LinkedIn Profile',
        href: 'https://www.linkedin.com/',
      },
      {
        type: 'github',
        label: 'GitHub Profile',
        href: 'https://github.com/',
      },
      {
        type: 'website',
        label: 'Personal Blog',
        href: 'https://example.com/blog',
      },
    ],
  },
}


