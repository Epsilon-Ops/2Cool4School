import Latex from './Latex.jsx';

// Rend une liste de blocs : { type: 'h' | 'p' | 'list' | 'latex', ... }
export default function ContentBlocks({ content }) {
  if (!content?.length) return null;
  return (
    <div className="content-blocks">
      {content.map((block, i) => {
        switch (block.type) {
          case 'h':
            return <h2 key={i}>{block.text}</h2>;
          case 'p':
            return <p key={i}>{block.text}</p>;
          case 'list':
            return (
              <ul key={i} className="check-list">
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case 'latex':
            return (
              <Latex key={i} display={block.display !== false}>
                {block.tex}
              </Latex>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
