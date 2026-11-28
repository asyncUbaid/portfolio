import { useEffect, useRef, useState } from "react";
import AnimatedSection from "../AnimatedSection/AnimatedSection";
import {
  FaArrowUpRightFromSquare,
  FaCodeBranch,
  FaXmark,
} from "react-icons/fa6";
import "./Projects.css";

const getExternalUrl = (value) => {
  const url = value?.trim();

  if (!url) {
    return "";
  }

  try {
    const parsedUrl = new URL(url);
    return ["http:", "https:"].includes(parsedUrl.protocol) ? url : "";
  } catch {
    return "";
  }
};

const splitList = (value) =>
  value
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean) || [];

const getProjectImageUrl = (value) => {
  const url = getExternalUrl(value);
  if (!url) return "";

  const parsedUrl = new URL(url);
  if (
    parsedUrl.hostname === "drive.google.com" ||
    parsedUrl.hostname === "drive.usercontent.google.com"
  ) {
    const fileId =
      parsedUrl.searchParams.get("id") ||
      parsedUrl.pathname.match(/\/file\/d\/([^/]+)/)?.[1];

    if (fileId) {
      return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1600`;
    }
  }

  return url;
};

const getProjectImages = (value) =>
  splitList(value).map(getProjectImageUrl).filter(Boolean);

function Projects({ projects }) {
  const visibleProjects = projects || [];
  const [selectedProject, setSelectedProject] = useState(null);
  const returnFocusRef = useRef(null);
  const closeButtonRef = useRef(null);
  const selectedProjectImages = selectedProject
    ? getProjectImages(selectedProject.ImageURLs)
    : [];

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }

      if (event.key === "Tab") {
        const dialog = document.querySelector(".project-modal");
        const focusableElements = dialog?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements?.[0];
        const lastElement = focusableElements?.[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [selectedProject]);

  const openProject = (project, trigger) => {
    returnFocusRef.current = trigger;
    setSelectedProject(project);
  };

  return (
    <AnimatedSection>
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="projects-heading">
            <span className="projects-eyebrow">A few things I’ve built</span>
            <h2 className="section-title">Selected Projects</h2>
            <p className="projects-intro">
              A collection of work, ideas, and the details behind how they came
              together.
            </p>
          </div>

          {visibleProjects.length > 0 ? (
            <div className="projects-grid">
              {visibleProjects.map((project, index) => {
                const images = getProjectImages(project.ImageURLs);
                const liveUrl = getExternalUrl(project.LiveURL);
                const sourceUrl = getExternalUrl(project.SourceURL);
                const isInDevelopment =
                  project.Status?.trim().toLowerCase() === "in development" ||
                  !liveUrl;
                const techStack = splitList(project.TechStack);
                const isFeatured =
                  project.Featured?.trim().toLowerCase() === "true";

                return (
                  <article
                    className={`project-card${isFeatured ? " project-card-featured" : ""}`}
                    key={project.Project || index}
                  >
                    <button
                      className="project-card-open"
                      type="button"
                      aria-label={`View ${project.Project} details`}
                      onClick={(event) => openProject(project, event.currentTarget)}
                    />
                    <div className="project-media">
                      {images[0] ? (
                        <img
                          className="project-cover"
                          src={images[0]}
                          alt={`${project.Project} project preview`}
                          loading="lazy"
                        />
                      ) : (
                        <div className="project-cover-placeholder" aria-hidden="true">
                          <span>{project.Project?.slice(0, 1) || "P"}</span>
                        </div>
                      )}
                      <span
                        className={`project-status${isInDevelopment ? " project-status-development" : ""}`}
                      >
                        {isInDevelopment ? "In development" : "Live project"}
                      </span>
                      {images.length > 1 && (
                        <div className="project-thumbnails" aria-label="More project photos">
                          {images.slice(1, 4).map((image, imageIndex) => (
                            <img
                              key={`${image}-${imageIndex}`}
                              src={image}
                              alt={`${project.Project} screenshot ${imageIndex + 2}`}
                              loading="lazy"
                            />
                          ))}
                          {images.length > 4 && (
                            <span className="project-more-images">
                              +{images.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="project-details">
                      {(project.Company || project.Role || project.Period) && (
                        <p className="project-context">
                          {[project.Role, project.Company, project.Period]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                      <h3>{project.Project}</h3>
                      {project.Description && (
                        <p className="project-description">{project.Description}</p>
                      )}
                      {project.MyWork && (
                        <div className="project-contribution">
                          <span>My contribution</span>
                          <p>{project.MyWork}</p>
                        </div>
                      )}

                      {techStack.length > 0 && (
                        <ul className="project-tech-list" aria-label="Technologies used">
                          {techStack.map((technology) => (
                            <li key={technology}>{technology}</li>
                          ))}
                        </ul>
                      )}

                      <div className="project-links">
                        <button
                          className="project-link project-detail-link"
                          type="button"
                          onClick={(event) =>
                            openProject(project, event.currentTarget)
                          }
                        >
                          View details
                        </button>
                        {liveUrl && (
                          <a
                            className="project-link project-link-primary"
                            href={liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View live <FaArrowUpRightFromSquare aria-hidden="true" />
                          </a>
                        )}
                        {sourceUrl && (
                          <a
                            className="project-link"
                            href={sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <FaCodeBranch aria-hidden="true" />
                            {isInDevelopment ? "View source" : "Source"}
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="projects-empty">
              Projects are being curated. Check back soon.
            </p>
          )}
        </div>
      </section>
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <header className="project-modal-header">
              <div>
                <span
                  className={`project-status project-modal-status${
                    selectedProject.Status?.trim().toLowerCase() === "in development" ||
                    !getExternalUrl(selectedProject.LiveURL)
                      ? " project-status-development"
                      : ""
                  }`}
                >
                  {selectedProject.Status?.trim().toLowerCase() === "in development" ||
                  !getExternalUrl(selectedProject.LiveURL)
                    ? "In development"
                    : "Live project"}
                </span>
                {(selectedProject.Company ||
                  selectedProject.Role ||
                  selectedProject.Period) && (
                  <p className="project-context project-modal-context">
                    {[
                      selectedProject.Role,
                      selectedProject.Company,
                      selectedProject.Period,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                <h2 id="project-modal-title">{selectedProject.Project}</h2>
              </div>
              <button
                ref={closeButtonRef}
                className="project-modal-close"
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <FaXmark aria-hidden="true" />
              </button>
            </header>

            {selectedProjectImages.length > 0 && (
              <div className="project-modal-gallery" aria-label="Project images">
                {selectedProjectImages.map((image, imageIndex) => (
                  <img
                    key={`${image}-${imageIndex}`}
                    src={image}
                    alt={`${selectedProject.Project} screenshot ${imageIndex + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="project-modal-content">
              {selectedProject.Description && (
                <div className="project-modal-section">
                  <h3>About the project</h3>
                  <p>{selectedProject.Description}</p>
                </div>
              )}
              {selectedProject.MyWork && (
                <div className="project-modal-section">
                  <h3>My contribution</h3>
                  <p>{selectedProject.MyWork}</p>
                </div>
              )}
              {splitList(selectedProject.TechStack).length > 0 && (
                <div className="project-modal-section">
                  <h3>Technologies</h3>
                  <ul className="project-tech-list">
                    {splitList(selectedProject.TechStack).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="project-links project-modal-links">
                {getExternalUrl(selectedProject.LiveURL) && (
                  <a
                    className="project-link project-link-primary"
                    href={getExternalUrl(selectedProject.LiveURL)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View live <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                )}
                {getExternalUrl(selectedProject.SourceURL) && (
                  <a
                    className="project-link"
                    href={getExternalUrl(selectedProject.SourceURL)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaCodeBranch aria-hidden="true" />
                    {getExternalUrl(selectedProject.LiveURL)
                      ? "Source"
                      : "View source"}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </AnimatedSection>
  );
}

export default Projects;
