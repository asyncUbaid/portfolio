import { fireEvent, render, screen, within } from "@testing-library/react";
import Projects from "./Projects";

jest.mock("../AnimatedSection/AnimatedSection", () => ({ children }) => children);

test("shows the source link and development status when a project has no live URL", () => {
  render(
    <Projects
      projects={[
        {
          Project: "Portfolio refresh",
          Status: "In development",
          Description: "A new portfolio experience.",
          MyWork: "Designed and built the project.",
          SourceURL: "https://github.com/example/portfolio",
        },
      ]}
    />
  );

  expect(screen.getByText("In development")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /view source/i })).toHaveAttribute(
    "href",
    "https://github.com/example/portfolio"
  );
  expect(screen.queryByRole("link", { name: /view live/i })).not.toBeInTheDocument();
});

test("shows a live project link when a deployment URL is available", () => {
  render(
    <Projects
      projects={[
        {
          Project: "Project launch",
          Status: "Live",
          LiveURL: "https://example.com",
        },
      ]}
    />
  );

  expect(screen.getByRole("link", { name: /view live/i })).toHaveAttribute(
    "href",
    "https://example.com"
  );
  expect(screen.getByText("Live project")).toBeInTheDocument();
});

test("opens project details with every photo and closes from the dialog", () => {
  render(
    <Projects
      projects={[
        {
          Project: "RepoMind AI",
          Status: "In development",
          Company: "Personal project",
          Role: "Developer",
          Period: "2025",
          Description: "An assistant for exploring repositories.",
          MyWork: "Built the interface and search workflow.",
          TechStack: "React, Node.js",
          ImageURLs:
            "https://images.example.com/one.jpg, https://images.example.com/two.jpg",
          SourceURL: "https://github.com/example/repomind",
        },
      ]}
    />
  );

  fireEvent.click(screen.getByRole("button", { name: "View RepoMind AI details" }));

  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByText("An assistant for exploring repositories.")).toBeInTheDocument();
  expect(within(dialog).getByText("Built the interface and search workflow.")).toBeInTheDocument();
  expect(within(dialog).getByRole("img", { name: "RepoMind AI screenshot 1" })).toHaveAttribute(
    "src",
    "https://images.example.com/one.jpg"
  );
  expect(within(dialog).getByRole("img", { name: "RepoMind AI screenshot 2" })).toHaveAttribute(
    "src",
    "https://images.example.com/two.jpg"
  );

  fireEvent.click(within(dialog).getByRole("button", { name: "Close project details" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("converts Google Drive share links to image thumbnail URLs", () => {
  render(
    <Projects
      projects={[
        {
          Project: "Drive image project",
          ImageURLs: "https://drive.google.com/file/d/drive-file-id/view?usp=sharing",
        },
      ]}
    />
  );

  expect(screen.getByRole("img", { name: "Drive image project project preview" })).toHaveAttribute(
    "src",
    "https://drive.google.com/thumbnail?id=drive-file-id&sz=w1600"
  );
});
