import React from 'react';
import { Mail, FileText, Github, GraduationCap, Linkedin } from 'lucide-react';

import './Hero.css';

// Links under the name. Leave a url empty to hide that link.
const LINKS = [
  { label: 'Email', url: 'mailto:minjuyoo@kaist.ac.kr', Icon: Mail },
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=qZyFus8AAAAJ', Icon: GraduationCap, external: true },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/minju-y-a72a79300/', Icon: Linkedin, external: true },
  { label: 'GitHub', url: '', Icon: Github, external: true }, // 'https://github.com/Minjuu1'
  { label: 'CV', url: '/files/cv.pdf', Icon: FileText, external: true },
];

// Left panel: photo, name, affiliation, and links.
export const Profile = () => {
  return (
    <section className="profile-section">
      <div className="hero-image">
        <img
          src="/images/minju_profile.jpeg"
          alt="Minju Yoo profile"
        />
      </div>
      <h1 className="hero-title">Minju Yoo</h1>
      <div className="hero-affiliation">
        <p>
          2nd-year M.S. Student, <a href="https://www.kaist.ac.kr/">KAIST School of Computing</a>
        </p>
        <p>
          <span className="affiliation-label">Labs:</span> <a href="https://cstlab.org/">CSTL</a>, <a href="https://www.kixlab.org/">KIXLAB</a>
        </p>
        <p>
          <span className="affiliation-label">Research Interests:</span> HCI, Learning Sciences
        </p>
      </div>
      <ul className="profile-links">
        {LINKS.filter((link) => link.url).map(({ label, url, Icon, external }) => (
          <li key={label}>
            <a
              href={url}
              className="profile-link"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

// Top of the right panel: research statement.
export const About = () => {
  return (
    <section className="about-section">
      <p className="hero-description">
        I am a master's student in the School of Computing at{' '}
        <a href="https://www.kaist.ac.kr/">KAIST</a>, co-advised by Prof.{' '}
        <a href="https://joseph.seering.org/">Joseph Seering</a> and Prof.{' '}
        <a href="https://juhokim.com/">Juho Kim</a>. Before joining KAIST, I studied Educational Technology at{' '}
        <a href="https://www.ewha.ac.kr/">Ewha Womans University</a>, and I have worked between education and computing since then.
      </p>
      <p className="hero-description">
        I design and study conversational AI agents that proactively guide students' learning, particularly in discussion-based settings. Drawing on Human-Computer Interaction and the Learning Sciences, I am interested in how an agent can understand each student's context from their interactions and use it to decide when and how to guide. Such guidance also has to fit the classroom it is used in, so I study how teachers, who know their students and instructional goals well, can adapt it to their own classes. Through this work, I hope to develop AI technologies that are deployed and sustained in real classrooms in close collaboration with teachers.
      </p>
      <p className="hero-description">
        I am currently applying to PhD programs for Fall 2027, where I plan to pursue this research further.
      </p>
      <p className="hero-description">
        Outside of research, I enjoy swimming and learning languages on Duolingo, and I'm currently studying German! If you share similar research interests or would just like to chat, feel free to reach out via{' '}
        <a href="mailto:minjuyoo@kaist.ac.kr">email</a>.
      </p>
    </section>
  );
};
