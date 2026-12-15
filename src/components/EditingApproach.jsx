import { Reveal } from "./Motion";

const steps = [
  {
    number: "EDIT 01",
    title: "Find the story",
    description: "We review the footage, identify the strongest moments and shape a clear direction for the edit.",
  },
  {
    number: "EDIT 02",
    title: "Build the pace",
    description: "We tighten pauses, structure the sequence and keep each cut working towards the message.",
  },
  {
    number: "EDIT 03",
    title: "Add the detail",
    description: "Captions, supporting visuals, motion graphics, sound design and colour are used where they serve the content.",
  },
  {
    number: "EDIT 04",
    title: "Prepare for publishing",
    description: "The finished video is checked and exported to suit the platform and format agreed for the project.",
  },
];

export default function EditingApproach() {
  return (
    <section className="rb-section rb-process" aria-labelledby="editing-approach-title">
      <div className="rb-wrap">
        <Reveal variant="heading">
          <p className="rb-eyebrow">Behind the edit</p>
          <h2 id="editing-approach-title">A good edit is more than <em>effects.</em></h2>
          <p className="rb-subtitle">
            Our approach to video editing is built around the story first. These are the creative steps we consider on every project, adapted to the footage, audience and platform.
          </p>
        </Reveal>
        <div className="rb-steps">
          {steps.map((step) => (
            <Reveal key={step.number} variant="card">
              <article className="rb-step">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
