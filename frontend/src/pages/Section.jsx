import { SECTIONS } from '../data/sections.js';
import ContentBlocks from '../components/ContentBlocks.jsx';
import Placeholder from '../components/Placeholder.jsx';
import PageHeader from '../components/PageHeader.jsx';

export default function Section({ id }) {
  const section = SECTIONS.find((s) => s.id === id);
  if (!section) return null;

  return (
    <>
      <PageHeader node={section} />
      {section.content?.length ? (
        <ContentBlocks content={section.content} />
      ) : (
        <Placeholder title={section.title} icon={section.icon} color={section.color}>
          {section.desc ? `${section.desc} Cette section arrive bientôt.` : undefined}
        </Placeholder>
      )}
    </>
  );
}
