/* Datos estructurados (schema.org) de la web anterior, por página. */
export const JSONLD = {
  "inicio": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Juan Manuel Escudier Vázquez",
    "alternateName": "Juanma Escudier",
    "jobTitle": "Cloud & DevSecOps Junior",
    "email": "mailto:juanmanuelescudier@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cádiz",
      "addressRegion": "Andalucía",
      "addressCountry": "ES"
    },
    "url": "https://www.juanmaescudier.com/",
    "sameAs": [
      "https://github.com/juanmaescudier",
      "https://www.linkedin.com/in/juanma-escudier"
    ],
    "knowsAbout": [
      "Amazon Web Services",
      "Terraform",
      "Docker",
      "Linux",
      "CI/CD",
      "Python",
      "Serverless"
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "AWS Certified Cloud Practitioner"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Microsoft Certified: Azure Fundamentals (AZ-900)"
      }
    ]
  },
  "jazz-en-la-jungla": {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "name": "Jazz en la Jungla",
    "description": "Serverless web platform on AWS using S3, CloudFront, API Gateway, Lambda and DynamoDB, provisioned with Terraform and deployed via GitHub Actions.",
    "author": {
      "@type": "Person",
      "name": "Juan Manuel Escudier Vázquez"
    },
    "codeRepository": "https://github.com/juanmaescudier",
    "url": "https://www.jazzenlajungla.com",
    "programmingLanguage": [
      "Python",
      "HCL",
      "JavaScript"
    ],
    "runtimePlatform": "Amazon Web Services"
  },
  "linux-aws-home-lab": {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "name": "Linux + AWS Home Lab",
    "description": "Self-hosted, secure hybrid infrastructure on 4 Ubuntu VMs: bastion jump host, network segmentation, Nginx + PostgreSQL, Bash automation, Prometheus + Grafana monitoring, AWS (IAM, S3) integration, Cloudflare Tunnel exposure and GitHub Actions CI/CD.",
    "author": {
      "@type": "Person",
      "name": "Juan Manuel Escudier Vázquez"
    },
    "codeRepository": "https://github.com/juanmaescudier/linux-lab",
    "programmingLanguage": [
      "Bash",
      "Python",
      "SQL"
    ],
    "runtimePlatform": "Ubuntu Server · AWS"
  },
  "docker-lab": {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "name": "Docker Lab",
    "description": "A containers lab (in progress): a 6-service Docker Compose platform (Flask API, async worker, PostgreSQL and two Redis) across 4 segmented networks, with hardened non-root images, two CI/CD pipelines that scan with Trivy and publish to GHCR, and observability with Prometheus, Grafana, cAdvisor, Fluent Bit, Elasticsearch and Kibana.",
    "author": {
      "@type": "Person",
      "name": "Juan Manuel Escudier Vázquez"
    },
    "codeRepository": "https://github.com/juanmaescudier/docker-lab",
    "programmingLanguage": [
      "Python",
      "YAML",
      "Bash"
    ],
    "runtimePlatform": "Docker · Docker Compose"
  }
};
