import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap in">
        <h2>Hiring for a full-stack role? Write to me.</h2>
        <a className="disp mail" href={`mailto:${contact.email}`}>{contact.email}</a>
        <div className="row">
          <a className="btn lg" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn lg" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
