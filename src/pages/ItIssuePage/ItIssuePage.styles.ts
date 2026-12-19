import styled from "styled-components";

export const Page = styled.main`
  width: min(100%, var(--site-shell));
  min-height: 65svh;
  margin-inline: auto;
  padding: clamp(36px, 6vw, 72px) var(--site-gutter);
  line-height: 1.55;
`;
export const Heading = styled.header`
  margin-bottom: var(--site-space-8);
  h1 { font-size: var(--site-title); letter-spacing: -.04em; }
  p { color: var(--site-muted); margin-top: var(--site-space-2); }
`;
export const Story = styled.article<{ $featured: boolean }>`
  display: flex;
  align-items: center;
  gap: clamp(16px, 3vw, 36px);
  padding-block: ${({ $featured }) => $featured ? "24px" : "15px"};
  border-block-start: 1px solid var(--site-border);
  & > div { min-width: 0; }
  h2 { font-size: ${({ $featured }) => $featured ? "clamp(23px, 4vw, 42px)" : "clamp(16px, 2.4vw, 20px)"}; }
  img { width: ${({ $featured }) => $featured ? "min(52%, 600px)" : "104px"}; }
  @media (max-width: 640px) {
    flex-direction: ${({ $featured }) => $featured ? "column" : "row"};
    align-items: start;
    img { width: ${({ $featured }) => $featured ? "100%" : "72px"}; }
  }
`;
export const Image = styled.img`
  flex: none;
  aspect-ratio: 1.77;
  object-fit: cover;
  border-radius: var(--site-radius);
  background: var(--site-surface);
`;
export const Source = styled.p`
  color: var(--site-muted);
  font-size: 12px;
  margin-bottom: 6px;
  overflow-wrap: anywhere;
`;
export const StoryTitle = styled.h2`
  line-height: 1.25;
  letter-spacing: -.025em;
  overflow-wrap: anywhere;
  a { color: inherit; text-decoration: none; }
  a:hover { color: var(--site-accent); text-decoration: underline; text-underline-offset: .18em; }
  span { color: var(--site-accent); font-size: .65em; }
`;
export const Feed = styled.section`border-bottom: 1px solid var(--site-border);`;
export const State = styled.p`color: var(--site-muted);`;
