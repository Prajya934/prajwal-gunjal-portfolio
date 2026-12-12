import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

const techStack: TechItem[][] = [
  [
    {
      "name": "Java",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-0.svg"),
      "url": "https://www.java.com/"
    },
    {
      "name": "Selenium",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-1.svg"),
      "url": "https://www.selenium.dev/"
    },
    {
      "name": "TestNG",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-2.svg"),
      "url": "https://testng.org/"
    },
    {
      "name": "Maven",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-3.svg"),
      "url": "https://maven.apache.org/"
    },
    {
      "name": "Jenkins",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-4.svg"),
      "url": "https://www.jenkins.io/"
    }
  ],
  [
    {
      "name": "Cucumber",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-5.svg"),
      "url": "https://cucumber.io/"
    },
    {
      "name": "Postman",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-6.svg"),
      "url": "https://www.postman.com/"
    },
    {
      "name": "SQL",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-7.svg"),
      "url": "https://www.postgresql.org/"
    },
    {
      "name": "Python",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-8.svg"),
      "url": "https://www.python.org/"
    },
    {
      "name": "Git",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-9.svg"),
      "url": "https://git-scm.com/"
    }
  ],
  [
    {
      "name": "GitHub",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-10.svg"),
      "url": "https://github.com/Prajya934"
    },
    {
      "name": "Claude AI",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-11.svg"),
      "url": "https://claude.ai/"
    },
    {
      "name": "Power BI",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-12.svg"),
      "url": "https://powerbi.microsoft.com/"
    },
    {
      "name": "Excel",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-13.svg"),
      "url": "https://www.microsoft.com/microsoft-365/excel"
    },
    {
      "name": "VS Code",
      "icon": (import.meta.env.BASE_URL + "images/tech/tech-14.svg"),
      "url": "https://code.visualstudio.com/"
    }
  ]
];

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video ref={videoRef} preload="none" loop muted playsInline className="techstack-video">
          <source src={import.meta.env.BASE_URL + "video/video.webm"} type="video/webm" />
        </video>
        <div className="techstack-overlay"></div>
      </div>
      <div className="techstack-content">
        <h2>Tools &amp; Technologies</h2>
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech) => (
                <a
                  key={tech.name}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <img src={tech.icon} alt={tech.name} loading="lazy" decoding="async" />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
