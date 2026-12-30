/**
 * Full page copy for service category pages, keyed by category slug.
 * Source: "Mediovate- Mobile App Development Page Content.docx".
 * Sections render in the order listed. `accent` is the part of the title
 * shown in the serif style. Categories without an entry use the default layout.
 */

type Heading = { title: string; accent: string };
type TextItem = { title: string; text: string; suitableFor?: string };

export type ServicePageSection = Heading &
  (
    | { kind: "intro"; intro: string[] }
    | {
        kind: "services";
        intro: string[];
        items: {
          name: string;
          /** Slug of the matching sub-service in itServices.ts. */
          slug: string;
          paragraphs: string[];
          listTitle: string;
          list: string[];
        }[];
      }
    | {
        kind: "types" | "process" | "why" | "engagement";
        intro: string[];
        items: TextItem[];
        note?: string[];
      }
    | {
        kind: "tech";
        intro: string[];
        table?: { name: string; use: string }[];
        groups?: { title: string; items: string[] }[];
        note: string[];
      }
    | { kind: "faq"; items: { question: string; answer: string }[] }
    | { kind: "cta"; intro: string[]; ctas: string[] }
  );

export type ServicePageContent = {
  meta?: { title: string; description: string };
  hero: Heading & { paragraphs: string[]; ctas: string[] };
  sections: ServicePageSection[];
};

export const SERVICE_PAGE_CONTENT: Record<string, ServicePageContent | undefined> = {
  "mobile-app-development": {
    hero: {
      title: "Custom Mobile App Development Services for Your Business",
      paragraphs: [
        "Turn your business idea into a mobile application people can use with confidence. Mediovate develops custom Android, iOS and cross-platform applications for businesses that want to serve customers better, make everyday tasks easier or bring a new digital product to market.",
        "From planning and interface design to development, testing and launch, we work with you to build an application around your business goals and the needs of the people who will use it."
      ],
      ctas: [
        "Get a Free Consultation",
        "Discuss Your Project"
      ],
      accent: "Mobile App Development"
    },
    sections: [
      {
        kind: "intro",
        title: "Mobile Applications Built Around the Way Your Business Works",
        intro: [
          "A useful mobile application does more than put your business on a phone. It gives customers a convenient way to interact with your services and can make important business activities easier to manage.",
          "At Mediovate, we work with startups, growing businesses and established organisations to plan and develop mobile applications that fit their requirements. Whether you are starting with a new idea, extending an existing service to mobile or improving an application you already have, we help you make the right decisions about features, design and technology.",
          "Our focus is on building applications that are easy to use, reliable and suitable for your business requirements."
        ],
        accent: "the Way Your Business Works"
      },
      {
        kind: "services",
        title: "Mobile App Development Services We Offer",
        intro: [
          "Every business has different requirements, and every application serves a different purpose. We offer mobile app development services that help businesses create useful digital products for their customers, employees and operations."
        ],
        items: [
          {
            name: "iOS App Development",
            slug: "ios-app-development",
            paragraphs: [
              "Reach customers across the Apple ecosystem with a mobile application designed for iPhone and iPad. Our iOS app development approach focuses on creating applications that are easy to navigate, reliable and aligned with Apple's platform requirements.",
              "Whether you are planning a new iOS application or improving an existing product, we can help turn your requirements into a practical mobile experience."
            ],
            listTitle: "Our iOS app development capabilities include:",
            list: [
              "Custom iPhone and iPad application development",
              "Native iOS development using Swift",
              "API and third-party service integration",
              "UI/UX design and implementation",
              "Application testing and performance optimisation",
              "App Store submission assistance"
            ]
          },
          {
            name: "Android App Development",
            slug: "android-app-development",
            paragraphs: [
              "Give Android users a convenient way to access your products and services. We develop Android applications based on your business requirements, with attention to usability, device compatibility and application performance.",
              "From customer-facing applications to business-focused mobile solutions, we help plan and develop Android applications with the features your users actually need."
            ],
            listTitle: "Our Android app development capabilities include:",
            list: [
              "Custom Android application development",
              "Native development using Kotlin",
              "Android interface design and implementation",
              "API and third-party service integration",
              "Device compatibility and application testing",
              "Google Play Store submission assistance"
            ]
          },
          {
            name: "Flutter App Development",
            slug: "flutter-app-development",
            paragraphs: [
              "If you want to develop an application for multiple platforms, Flutter can be a suitable option. It allows developers to share much of the application code while creating consistent experiences across supported devices.",
              "We use Flutter where it fits the project's functionality, design requirements and long-term development plans."
            ],
            listTitle: "Our Flutter app development capabilities include:",
            list: [
              "Custom Flutter application development",
              "Android and iOS application development",
              "Responsive interface development",
              "Firebase and API integration",
              "Application testing and optimisation",
              "Deployment assistance"
            ]
          },
          {
            name: "React Native App Development",
            slug: "react-native-development",
            paragraphs: [
              "React Native helps businesses develop mobile applications for Android and iOS while sharing a significant portion of the codebase. It can be a practical choice for projects that need to support multiple platforms without maintaining completely separate applications.",
              "We consider your application requirements before recommending React Native as the development framework."
            ],
            listTitle: "Our React Native development capabilities include:",
            list: [
              "Custom React Native application development",
              "Android and iOS application development",
              "Interactive interface development",
              "Backend and API integration",
              "Application performance optimisation",
              "Testing and deployment assistance"
            ]
          },
          {
            name: "Cross-Platform App Development",
            slug: "cross-platform-app-development",
            paragraphs: [
              "When your target audience uses different mobile platforms, cross-platform development can help you reach more users through a shared development approach.",
              "We evaluate your application features, platform requirements and expected user experience before recommending a suitable framework and development strategy."
            ],
            listTitle: "Our cross-platform development capabilities include:",
            list: [
              "Shared application architecture",
              "Android and iOS support",
              "Platform-specific functionality",
              "API and backend connectivity",
              "Testing across supported devices",
              "Planning for future application improvements"
            ]
          },
          {
            name: "Ionic App Development",
            slug: "ionic-app-development",
            paragraphs: [
              "Ionic is a suitable option for certain hybrid mobile applications that make use of web technologies. It can help businesses develop applications using a shared development environment.",
              "We assess your application's functionality and performance requirements to determine whether Ionic is the right choice for your project."
            ],
            listTitle: "Our Ionic development capabilities include:",
            list: [
              "Custom Ionic application development",
              "Hybrid mobile application development",
              "Web technology integration",
              "API connectivity",
              "User interface development",
              "Application testing and deployment assistance"
            ]
          }
        ],
        accent: "Services We Offer"
      },
      {
        kind: "types",
        title: "Mobile Applications Designed for Different Business Needs",
        intro: [
          "Different industries have different challenges, and the right mobile application can make everyday activities more convenient for both businesses and their customers.",
          "We develop applications based on the specific requirements, features and users of each project."
        ],
        items: [
          {
            title: "Business Applications",
            text: "Make everyday business activities easier with applications designed for internal operations, employee communication, workflow management and other business requirements."
          },
          {
            title: "E-commerce Applications",
            text: "Give customers a convenient shopping experience with product catalogues, customer accounts, shopping carts, payment gateway integrations and order management features."
          },
          {
            title: "On-Demand Applications",
            text: "Connect customers with service providers through applications that support bookings, scheduling, order tracking and service management."
          },
          {
            title: "Healthcare Applications",
            text: "Develop digital healthcare solutions that support appointment scheduling, patient communication and access to relevant healthcare services, with appropriate privacy and regulatory considerations."
          },
          {
            title: "Education Applications",
            text: "Make learning more accessible through applications featuring course management, student accounts, educational resources, assessments and communication tools."
          },
          {
            title: "Enterprise Applications",
            text: "Support business operations with customised applications designed around organisational workflows, employee requirements, reporting and existing business systems."
          }
        ],
        accent: "Different Business Needs"
      },
      {
        kind: "process",
        title: "How We Turn Your App Idea into a Working Product",
        intro: [
          "Building a successful mobile application requires more than development alone. It starts with understanding your idea, identifying the right features and planning an experience that works for your users.",
          "At Mediovate, we follow a structured development process to keep each stage clear and aligned with your requirements."
        ],
        items: [
          {
            title: "Discovery and Requirement Analysis",
            text: "We begin by understanding your business, target audience, application idea and expected functionality. This helps us identify the important features and define the initial project scope."
          },
          {
            title: "Strategy and Technical Planning",
            text: "Once the requirements are clear, we evaluate the platform, development framework, application architecture and integration needs. We then recommend an approach that suits your project."
          },
          {
            title: "UI/UX Design and Prototyping",
            text: "We plan the application's structure, user journeys and screen layouts. Wireframes and prototypes help visualise how users will interact with the application before development begins."
          },
          {
            title: "Mobile App Development",
            text: "Our development team works on the agreed application features, including mobile interfaces, backend functionality, database connections and required API integrations."
          },
          {
            title: "Testing and Quality Assurance",
            text: "Before launch, we test important application features, navigation, compatibility and performance across supported devices. We address identified issues to improve the application's reliability."
          },
          {
            title: "Deployment and Launch",
            text: "Once the application is ready, we assist with preparing it for release and the relevant submission requirements for the Apple App Store and Google Play Store. Final approval depends on each platform's review process."
          },
          {
            title: "Maintenance and Continuous Improvements",
            text: "An application may need updates after launch as user requirements and technology change. We can support agreed maintenance needs, including bug fixes, compatibility updates, performance improvements and additional features."
          }
        ],
        accent: "a Working Product"
      },
      {
        kind: "tech",
        title: "Choosing the Right Technology for Your Mobile Application",
        intro: [
          "The technology behind an application affects how it works, which devices it supports and how it can be maintained in the future.",
          "We consider your application requirements, features and development goals before selecting an appropriate technology."
        ],
        table: [
          {
            name: "Swift",
            use: "Native iOS development"
          },
          {
            name: "Kotlin",
            use: "Native Android development"
          },
          {
            name: "Flutter",
            use: "Cross-platform application development"
          },
          {
            name: "React Native",
            use: "Cross-platform mobile applications"
          },
          {
            name: "Ionic",
            use: "Hybrid mobile application development"
          },
          {
            name: "Firebase",
            use: "Backend services and application integrations"
          }
        ],
        note: [
          "Our technology selection depends on the specific requirements of your project. We focus on choosing an approach that supports your application's functionality and future development needs."
        ],
        accent: "Your Mobile Application"
      },
      {
        kind: "why",
        title: "A Practical Approach to Mobile App Development",
        intro: [
          "Choosing a mobile app development partner is an important decision. You need a team that understands your requirements, explains the available options and focuses on building an application that serves a real purpose.",
          "At Mediovate, we aim to make the development process clear and collaborative, from the initial discussion through development and launch."
        ],
        items: [
          {
            title: "Understanding Your Business Requirements",
            text: "We begin by understanding what you want your application to achieve. This helps us plan features and functionality around your actual business needs."
          },
          {
            title: "The Right Development Approach",
            text: "Every project is different. We help you evaluate native Android, native iOS and cross-platform development options based on your application requirements."
          },
          {
            title: "Focus on User Experience",
            text: "An application should be easy to understand and navigate. We consider user journeys, screen layouts and interactions while planning the application experience."
          },
          {
            title: "Development with Future Needs in Mind",
            text: "We consider how your application may evolve over time and plan its structure with future features and improvements in mind."
          },
          {
            title: "Integration with Existing Systems",
            text: "Where required, we can plan connections with APIs, databases, backend services and third-party platforms to support your application's functionality."
          },
          {
            title: "Support Beyond Development",
            text: "Our involvement can extend beyond the initial development process to include deployment, maintenance and future application improvements based on the agreed project scope."
          }
        ],
        accent: "Mobile App Development"
      },
      {
        kind: "engagement",
        title: "Flexible Ways to Work with Our Development Team",
        intro: [
          "Different projects require different levels of development support. We offer flexible engagement approaches depending on your project scope, development requirements and business priorities."
        ],
        items: [
          {
            title: "Fixed-Price Development",
            text: "A suitable option for projects with clearly defined requirements, agreed functionality and an established development scope."
          },
          {
            title: "Dedicated Development Team",
            text: "An option for businesses working on long-term digital products that require continuous development, feature improvements and technical support."
          },
          {
            title: "Additional Developer Support",
            text: "If you already have an in-house development team, you may need additional technical expertise or development capacity. We can discuss the skills and level of involvement required for your project."
          }
        ],
        note: [
          "Our team can help you identify an engagement model that fits your project requirements and budget."
        ],
        accent: "Our Development Team"
      },
      {
        kind: "faq",
        title: "Frequently Asked Questions About Mobile App Development",
        items: [
          {
            question: "How much does it cost to develop a mobile application?",
            answer: "The cost depends on the application's features, design requirements, platforms, integrations and overall complexity. Once we understand your requirements, we can discuss the project scope and prepare an estimate."
          },
          {
            question: "How long does mobile app development take?",
            answer: "The development timeline depends on the number of features, design requirements, integrations and testing involved. We provide a more accurate timeline after reviewing your project requirements."
          },
          {
            question: "Should I choose native or cross-platform app development?",
            answer: "Native development may be suitable when your application requires platform-specific features or specialised device capabilities. Cross-platform development using Flutter or React Native can be a good option when you want to support Android and iOS through a shared codebase. The right choice depends on your application requirements."
          },
          {
            question: "Can you develop an application for both Android and iOS?",
            answer: "Yes. We can plan applications for both platforms using native development or a suitable cross-platform framework. The recommended approach depends on your application's functionality and business goals."
          },
          {
            question: "Do you provide UI/UX design for mobile applications?",
            answer: "Yes. UI/UX design can be included in the development process. It may cover user journeys, wireframes, prototypes and the design of application screens and interactions."
          },
          {
            question: "Can you integrate payment gateways and third-party APIs?",
            answer: "Yes. Payment gateways, external APIs and third-party services can be integrated according to your application's requirements and the technical capabilities of the service providers."
          },
          {
            question: "Do you help publish applications on Google Play and the Apple App Store?",
            answer: "We assist with application preparation and the relevant store submission requirements. Final approval and publication depend on the respective platform's review policies."
          },
          {
            question: "Do you provide mobile app maintenance and support?",
            answer: "Yes. Post-launch support can include bug fixes, compatibility updates, performance improvements and additional features based on the agreed support requirements."
          },
          {
            question: "Can you improve or rebuild an existing mobile application?",
            answer: "Yes. We can review your existing application to understand its technology, functionality and performance issues. Based on the assessment, we can discuss improvements, upgrades or redevelopment options."
          }
        ],
        accent: "Mobile App Development"
      },
      {
        kind: "cta",
        title: "Have a Mobile App Idea? Let's Talk About It.",
        intro: [
          "Every mobile application starts with an idea. Turning that idea into something people can actually use requires the right planning, technology and development approach.",
          "Whether you are planning a new application, bringing an existing service to mobile or improving an application already in use, Mediovate can help you explore the next steps.",
          "Tell us about your idea, the features you have in mind and the people you want to reach. Let's discuss how we can turn your requirements into a practical mobile application."
        ],
        ctas: [
          "Start Your Project",
          "Get a Free Consultation"
        ],
        accent: "Let's Talk About It."
      }
    ]
  },
  "web-development": {
    meta: {
      title: "Web Development Services for Businesses | Mediovate",
      description: "Mediovate offers web development services, including custom websites and web applications built around your business needs, users and future goals."
    },
    hero: {
      title: "Web Development Services Built Around Your Business",
      paragraphs: [
        "Your website should make it easier for customers to understand your business, explore your services and connect with your team.",
        "At Mediovate, we develop responsive websites and custom web applications that match your business goals. From professional business websites to feature-rich web platforms, we focus on creating digital solutions that are practical, user-friendly and built to support your future needs."
      ],
      ctas: [
        "Get a Free Consultation",
        "Discuss Your Project"
      ],
      accent: "Built Around Your Business"
    },
    sections: [
      {
        kind: "intro",
        title: "Web Development Solutions That Work for Your Business",
        intro: [
          "Every business has different goals, customers and ways of working. Your website should reflect those differences rather than follow a one-size-fits-all approach.",
          "At Mediovate, we take the time to understand what your business needs before deciding how to build your website or web application. We focus on the right structure, useful features, smooth navigation and a consistent experience across devices.",
          "Whether you are starting a new website, upgrading an existing platform or planning a custom web application, we help turn your requirements into a practical digital solution."
        ],
        accent: "Work for Your Business"
      },
      {
        kind: "services",
        title: "Our Web Development Services",
        intro: [
          "We provide web development solutions for businesses with different technical and functional requirements. From simple business websites to custom web applications, our approach focuses on usability, performance and maintainability."
        ],
        items: [
          {
            name: "Website Development",
            slug: "website-development",
            paragraphs: [
              "A professional website helps customers understand your business and find the information they need. We develop responsive websites with clear layouts, organised content and user-friendly navigation."
            ],
            listTitle: "Our website development services include:",
            list: [
              "Business and corporate website development",
              "Custom website design and development",
              "Responsive website development",
              "Landing page development",
              "Website redesign and upgrades",
              "Contact forms and enquiry integrations"
            ]
          },
          {
            name: "Web Application Development",
            slug: "web-application-development",
            paragraphs: [
              "When your business needs more than a traditional website, a custom web application can help manage information, automate workflows and improve customer interactions.",
              "We develop web applications based on your business processes and required functionality."
            ],
            listTitle: "Our web application services include:",
            list: [
              "Custom web application development",
              "Customer portals and user dashboards",
              "Admin panels and management systems",
              "Database-driven applications",
              "API development and integration",
              "Existing application improvements"
            ]
          },
          {
            name: "Custom Web Development",
            slug: "custom-web-development",
            paragraphs: [
              "Ready-made templates and platforms may not always support the way your business operates. Custom web development gives you greater flexibility to build features and functionality around your specific requirements."
            ],
            listTitle: "Our custom development services include:",
            list: [
              "Custom website and application development",
              "Business-specific functionality",
              "Database design and integration",
              "Third-party service integration",
              "Custom dashboards and portals",
              "Application upgrades and improvements"
            ]
          },
          {
            name: "PHP Development",
            slug: "php-development",
            paragraphs: [
              "PHP is widely used for developing dynamic websites and web applications. We use PHP to build and improve web solutions that require reliable backend functionality and database connectivity."
            ],
            listTitle: "Our PHP development services include:",
            list: [
              "Custom PHP website development",
              "Dynamic web application development",
              "Backend development",
              "Database integration",
              "PHP application upgrades",
              "Laravel development, where suitable"
            ]
          },
          {
            name: "ReactJS Development",
            slug: "reactjs-development",
            paragraphs: [
              "A smooth and interactive interface can make a website or application easier to use. We use ReactJS to develop modern front-end experiences with reusable components and organised application structures."
            ],
            listTitle: "Our ReactJS development services include:",
            list: [
              "ReactJS website development",
              "Interactive user interfaces",
              "Single-page applications",
              "Custom dashboards",
              "API integration",
              "Existing React application improvements"
            ]
          },
          {
            name: "Angular Development",
            slug: "angular-development",
            paragraphs: [
              "Angular provides a structured framework for developing feature-rich web applications. It can be a suitable choice for projects that require organised components and maintainable front-end architecture."
            ],
            listTitle: "Our Angular development services include:",
            list: [
              "Angular web application development",
              "Single-page applications",
              "Enterprise application interfaces",
              "Component-based development",
              "API integration",
              "Application upgrades and maintenance"
            ]
          },
          {
            name: "Vue.js Development",
            slug: "vue-js-development",
            paragraphs: [
              "Vue.js offers a flexible approach to building interactive web interfaces. We use it for projects that need responsive front-end experiences and a practical application structure."
            ],
            listTitle: "Our Vue.js development services include:",
            list: [
              "Vue.js website development",
              "Interactive front-end development",
              "Single-page applications",
              "Reusable UI components",
              "API integration",
              "Existing application improvements"
            ]
          },
          {
            name: "Node.js Development",
            slug: "node-js-development",
            paragraphs: [
              "The backend of a website or application manages data, requests and communication between different services. We use Node.js to develop backend systems and APIs according to project requirements."
            ],
            listTitle: "Our Node.js development services include:",
            list: [
              "Node.js backend development",
              "REST API development",
              "Real-time application functionality",
              "Database connectivity",
              "Third-party integrations",
              "Backend upgrades and maintenance"
            ]
          },
          {
            name: "Python Development",
            slug: "python-development",
            paragraphs: [
              "Python supports a wide range of web development requirements, including backend systems and data-driven applications. We use it where its capabilities suit the technical needs of a project."
            ],
            listTitle: "Our Python development services include:",
            list: [
              "Python web application development",
              "Backend development",
              "Database integration",
              "Data processing",
              "Workflow automation",
              "API development"
            ]
          },
          {
            name: "Java Development",
            slug: "java-development",
            paragraphs: [
              "Java is used to develop structured backend systems and business applications. We provide Java development for projects that require organised application architecture and specific backend functionality."
            ],
            listTitle: "Our Java development services include:",
            list: [
              "Java web application development",
              "Backend system development",
              "Enterprise application development",
              "API integration",
              "Database connectivity",
              "Application upgrades and maintenance"
            ]
          },
          {
            name: "Django Development",
            slug: "django-development",
            paragraphs: [
              "Django is a Python-based framework that provides a structured foundation for web application development. It can be useful for projects that require database-driven functionality and organised backend development."
            ],
            listTitle: "Our Django development services include:",
            list: [
              "Django web application development",
              "Custom backend development",
              "Database-driven platforms",
              "User authentication and management",
              "API development",
              "Application maintenance"
            ]
          },
          {
            name: "MERN Stack Development",
            slug: "mern-stack-development",
            paragraphs: [
              "The MERN stack combines MongoDB, Express.js, React and Node.js to build full-stack JavaScript applications. It can be suitable for projects that need connected front-end and backend functionality."
            ],
            listTitle: "Our MERN stack development services include:",
            list: [
              "Full-stack MERN application development",
              "React front-end development",
              "Node.js and Express backend development",
              "MongoDB database integration",
              "API development",
              "Custom web platform development"
            ]
          },
          {
            name: "MEAN Stack Development",
            slug: "mean-stack-development",
            paragraphs: [
              "The MEAN stack combines MongoDB, Express.js, Angular and Node.js. It provides a full-stack JavaScript development approach for applications that use Angular on the front end."
            ],
            listTitle: "Our MEAN stack development services include:",
            list: [
              "Full-stack MEAN application development",
              "Angular front-end development",
              "Node.js backend development",
              "MongoDB database integration",
              "API development",
              "Application upgrades and support"
            ]
          }
        ],
        accent: "Development Services"
      },
      {
        kind: "why",
        title: "A Practical Approach to Web Development",
        intro: [
          "Choosing a web development partner means finding a team that understands your requirements and knows how to turn them into a working solution.",
          "At Mediovate, we focus on the following aspects throughout the development process."
        ],
        items: [
          {
            title: "Understanding Your Business Requirements",
            text: "We begin by understanding your business, target audience, project objectives and the features you need. This helps us plan a solution that addresses your actual requirements."
          },
          {
            title: "Choosing the Right Technology",
            text: "Different projects need different technologies. We consider your project scope, functionality and future plans before recommending a suitable development approach."
          },
          {
            title: "User-Friendly Experience",
            text: "A website should be easy to navigate and understand. We focus on clear layouts, useful functionality and responsive experiences across different devices."
          },
          {
            title: "Performance and Code Quality",
            text: "We consider website performance, code organisation and appropriate testing during development to help create a reliable solution."
          },
          {
            title: "Flexible Development",
            text: "Your business requirements may change over time. We aim to build maintainable solutions that can be updated and extended as your needs develop."
          },
          {
            title: "Support and Improvements",
            text: "Websites and applications may need attention after launch. We can discuss ongoing maintenance, technical improvements and additional development support based on your requirements."
          }
        ],
        accent: "Web Development"
      },
      {
        kind: "process",
        title: "From Project Planning to Final Deployment",
        intro: [
          "A clear development process helps keep your project organised and ensures that the final solution reflects your requirements."
        ],
        items: [
          {
            title: "Requirement Discussion",
            text: "We discuss your business objectives, target users, project scope and the functionality you want to include."
          },
          {
            title: "Planning and Technical Analysis",
            text: "We define the project requirements, technical approach, development priorities and suitable technologies."
          },
          {
            title: "UI/UX Design",
            text: "We plan the website or application's layout, navigation and user journey to create a clear and consistent experience."
          },
          {
            title: "Front-End and Back-End Development",
            text: "Our development team builds the user-facing interface and backend functionality according to the agreed project scope."
          },
          {
            title: "Testing and Quality Assurance",
            text: "We test the website or application for functionality, responsiveness, usability and performance before deployment."
          },
          {
            title: "Deployment and Launch",
            text: "Once the solution is ready, we assist with deployment and the steps required to make it available to users."
          },
          {
            title: "Maintenance and Improvements",
            text: "After launch, we can support updates, bug fixes and additional features as your business requirements change."
          }
        ],
        accent: "Final Deployment"
      },
      {
        kind: "tech",
        title: "Technologies We Use for Web Development",
        intro: [
          "The technology behind a website or application affects how it works, how it can be maintained and how easily it can support future requirements.",
          "We work with different development technologies and frameworks, selecting an appropriate combination based on the project's functionality and technical needs."
        ],
        groups: [
          {
            title: "Front-End Technologies",
            items: [
              "React",
              "Angular",
              "Vue.js",
              "Next.js"
            ]
          },
          {
            title: "Back-End Technologies",
            items: [
              "Node.js",
              "PHP",
              "Python",
              "Java"
            ]
          },
          {
            title: "Frameworks and Development Stacks",
            items: [
              "Django",
              "Laravel",
              "MERN Stack",
              "MEAN Stack"
            ]
          },
          {
            title: "Database and Integration",
            items: [
              "MongoDB",
              "Relational databases",
              "REST APIs",
              "Third-party API integrations"
            ]
          }
        ],
        note: [
          "The final technology selection depends on the project scope, required features and long-term maintenance needs."
        ],
        accent: "Web Development"
      },
      {
        kind: "engagement",
        title: "Choose a Development Model That Works for Your Project",
        intro: [
          "Every project has different development requirements. We offer flexible engagement options to help businesses choose the right level of development support."
        ],
        items: [
          {
            title: "Fixed-Price Development",
            text: "Suitable for projects with clearly defined requirements and deliverables. The project scope, estimated timeline and cost are discussed before development begins.",
            suitableFor: "Business websites, defined web applications and projects with a fixed scope."
          },
          {
            title: "Dedicated Development Team",
            text: "Work with a development team for projects that require ongoing development, regular updates and continued technical involvement.",
            suitableFor: "Long-term web applications, digital products and projects with evolving requirements."
          },
          {
            title: "Hire Developers",
            text: "Add development expertise to your existing team when you need additional technical support or specific development skills.",
            suitableFor: "Businesses that need additional development capacity or specialised technical expertise."
          }
        ],
        accent: "Works for Your Project"
      },
      {
        kind: "faq",
        title: "Frequently Asked Questions About Web Development",
        items: [
          {
            question: "What types of websites does Mediovate develop?",
            answer: "Mediovate works on business websites, corporate websites, custom websites and web applications. The development approach depends on your business requirements, project scope and expected functionality."
          },
          {
            question: "What is the difference between website development and web application development?",
            answer: "Website development generally focuses on presenting business information, services and content online. Web application development involves interactive features such as user accounts, dashboards, booking systems, data management and custom workflows."
          },
          {
            question: "Which technology is best for web development?",
            answer: "There is no single technology that works best for every project. React, Angular, Vue.js, PHP, Node.js, Python and Java serve different purposes. The right choice depends on your project requirements and future plans."
          },
          {
            question: "How much does it cost to develop a website?",
            answer: "Website development costs depend on the design, number of pages, features, integrations and technical complexity. A simple business website will have different requirements from a custom web application. Contact our team to discuss your project and get an estimate."
          },
          {
            question: "How long does it take to develop a website?",
            answer: "The development timeline depends on the project's size, design requirements, functionality and feedback process. Once we understand your requirements, we can provide an estimated timeline."
          },
          {
            question: "Can Mediovate redesign my existing website?",
            answer: "Yes. We can help redesign or rebuild an existing website based on your requirements. This may include updating the layout, improving mobile usability, reorganising content and upgrading the underlying technology."
          },
          {
            question: "Will my website work on mobile devices?",
            answer: "We develop responsive websites designed to adapt to different screen sizes, including mobile phones, tablets and desktop computers. The responsive experience is checked during testing."
          },
          {
            question: "Can you integrate third-party APIs into my website?",
            answer: "Yes. Depending on the project requirements, we can integrate suitable third-party APIs and services, including payment gateways, CRM platforms, communication tools and other business systems."
          },
          {
            question: "Do you provide website maintenance after launch?",
            answer: "Maintenance and ongoing development support can be discussed as part of your project. This may include bug fixes, updates, performance improvements and additional features."
          },
          {
            question: "Can you develop a custom web application for my business?",
            answer: "Yes. We can discuss your business processes, required features and technical needs to identify a suitable approach for developing a custom web application."
          },
          {
            question: "Will my website be SEO-friendly?",
            answer: "We consider technical aspects such as responsive layouts, page structure, heading hierarchy and performance during development. Search rankings also depend on content quality, competition and ongoing SEO work, so they cannot be guaranteed through development alone."
          },
          {
            question: "Can you upgrade my existing web application?",
            answer: "Yes. We can review your current application, understand the issues or additional requirements and discuss suitable improvements, upgrades and new functionality."
          }
        ],
        accent: "Web Development"
      },
      {
        kind: "cta",
        title: "Have a Web Project in Mind? Let's Discuss It.",
        intro: [
          "Whether you need a new business website, a custom web application or improvements to an existing platform, the first step is understanding what you want to achieve.",
          "Tell us about your project, the challenges you are facing and the features you have in mind. Our team will discuss your requirements and help you identify a suitable development approach."
        ],
        ctas: [
          "Start Your Project",
          "Get a Free Consultation"
        ],
        accent: "Let's Discuss It."
      }
    ]
  }
};
