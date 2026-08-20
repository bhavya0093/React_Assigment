/*
Copilot suggestion:

function ProjectCard({ title, image, description, projectUrl }) {
  return (
    <article>
      <img src={image} alt={title} width="200" />
      <h2>{title}</h2>
      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noreferrer">
        View Project
      </a>
    </article>
  );
}

export default ProjectCard;
*/

function ProjectCard({ title, image, description, projectUrl }) {
  return (
    <article>
      <img src={image} alt={title} width="200" />
      <h2>{title}</h2>
      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noreferrer">
        View Project
      </a>
    </article>
  );
}

export default ProjectCard;