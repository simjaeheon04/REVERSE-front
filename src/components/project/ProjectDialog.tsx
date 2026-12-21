import { useState, type Ref } from "react";
import styled from "styled-components";
import type { ProjectContent } from "../../services/projectAPI";

type CardProject = Omit<ProjectContent, "makers"> & { makers?: string[] };

function ProjectImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? null : <img src={src} alt="" onError={() => setFailed(true)} />;
}

export function ProjectCard({ project }: { project: CardProject }) {
  const { projectName, description, photoUrl, makers } = project;
  return (
    <Card>
      {photoUrl && <ProjectImage key={photoUrl} src={photoUrl} />}
      <div>
        <h2>{projectName}</h2>
        <p>{description}</p>
        {!!makers?.length && (
          <section>
            <h3>메이커</h3>
            <p>{makers.join(", ")}</p>
          </section>
        )}
      </div>
    </Card>
  );
}

export default function ProjectDialog({ project, ref }: {
  project: CardProject;
  ref: Ref<HTMLDialogElement>;
}) {
  return (
    <Dialog ref={ref} aria-label={project.projectName} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <form method="dialog">
        <button type="submit" aria-label="닫기">Close</button>
      </form>
      <ProjectCard project={project} />
    </Dialog>
  );
}

const Card = styled.article`
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  background: var(--site-panel);
  color: var(--site-text);
  text-align: left;
  overflow-wrap: anywhere;
  word-break: keep-all;

  img {
    display: block;
    width: 100%;
    aspect-ratio: 12 / 7;
    object-fit: cover;
  }
  > div { padding: clamp(22px, 5vw, 32px); }
  h2 { font-size: clamp(24px, 4vw, 30px); font-weight: 700; letter-spacing: -.035em; line-height: 1.25; }
  p { margin-top: 14px; font-size: 17px; line-height: 1.75; white-space: pre-wrap; }
  section { margin-top: 26px; }
  h3 { font-size: 15px; font-weight: 700; }
  section p { margin-top: 8px; font-size: 16px; }
  @media (max-width: 520px) { p { font-size: 16px; } }
`;

const Dialog = styled.dialog`
  margin: auto;
  border: 0;
  padding: 0;
  width: min(510px, 100% - 32px);
  max-width: none;
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: transparent;
  &::backdrop { background: rgb(8 20 38 / 65%); backdrop-filter: blur(9px); }
  body:has(&[open]) { overflow: hidden; }
  form { text-align: right; }
  button {
    border: none;
    padding: 10px;
    min-height: 44px;
    font-size: 16px;
    font-weight: 700;
    background: transparent;
    color: white;
    cursor: pointer;
  }
  button:hover { color: #b5e2fa; }
  button:focus-visible { outline-offset: -3px; }
  @media (prefers-reduced-motion: no-preference) {
    &[open] { animation: project-open .18s ease-out; }
    @keyframes project-open { from { opacity: 0; transform: translateY(8px); } }
  }
`;
