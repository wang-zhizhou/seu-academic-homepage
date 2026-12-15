import Motion from "./Motion";

const profile = {
  name: "Wangzhi Zhou",
  englishName: "Wangzhi Zhou",
  initials: "WZ",
  department: "School of Mathematics",
  university: "Southeast University",
  degree: "Undergraduate",
  email: "wangzhizhou474@gmail.com",
  github: "https://github.com/wang-zhizhou",
  graduation: "2027",
};

const publications = [
  {
    title:
      "A Theoretical Perspective on Denoisong Diffusion Probabilistic Models: The Denoising Process as an Exact Reverse-Time Diffusion",
    authors: "Yuanqiu Mo, Wangzhi Zhou, Soura Dasgupta, and Brian D. O. Anderson",
    venue: "arXiv preprint arXiv:2611.39256",
    year: "2026",
    links: [
      {
        label: "arXiv",
        url: "https://arxiv.org/abs/2611.39256",
      },
    ],
  },
  {
    title:
      "A Globally Convergent Line-Search Quasi-Newton Method for Discounted Markov Decision Processes",
    authors: "Wangzhi Zhou, Yuanqiu Mo, and Wenwu Yu",
    venue: "arXiv preprint arXiv:2611.11073",
    year: "2026",
    links: [
      {
        label: "arXiv",
        url: "https://arxiv.org/abs/2611.11073",
      },
    ],
  },
  {
    title:
      "Finite-Time Optimal Policy Identification for the Stochastic Shortest Path Problem",
    authors: "Wangzhi Zhou, Yuanqiu Mo, and Soura Dasgupta",
    venue:
      "IEEE Control Systems Letters, vol. 10, pp. 409–414",
    year: "2026",
    links: [
      {
        label: "DOI",
        url: "https://doi.org/10.1109/LCSYS.2026.3697256",
      },
    ],
  },
  {
    title:
      "An Early Termination Strategy for the Distributed Biased Min-Consensus Protocol Under Disturbances",
    authors: "Zicheng Huang*, Wangzhi Zhou*, and Yuanqiu Mo",
    venue:
      "2025 International Conference on Networking, Sensing and Control (ICNSC), pp. 181–186",
    year: "2025",
    links: [
      {
        label: "DOI",
        url: "https://doi.org/10.1109/ICNSC66229.2025.00038",
      },
    ],
  },
];

const news = [
  {
    date: "2026.07",
    content: "Paper accepted to 2026 IEEE CDC",
  },
  {
    date: "2026.05",
    content: "Paper accepted to 2026 L-CSS",
  },
  {
    date: "2025.10",
    content: "Paper won the 2025 IEEE ICNSC Best Paper Finalist",
  },
  {
    date: "2025.09",
    content: "Paper accepted to 2025 IEEE ICNSC",
  },
];

const projects = [
  {
    title:
      "Reinforcement Learning Agent Environment for Financial Applications",
    period: "Ongoing",
    description:
      "Developing a reinforcement learning environment for financial decision-making, including state and action space design, reward modeling, transaction constraints, and agent evaluation.",
    links: [],
  },
  {
    title:
      "Time-LLM Forecasting and Synthetic Data Generation",
    period: "Ongoing",
    description:
      "Applying Time-LLM to time-series forecasting and exploring synthetic data generation for model training, evaluation, and robustness analysis.",
    links: [],
  },
];
const interests = [
  {
    text: "Dynamic Programming and Reinforcement Learning",
  },
  {
    text: "Stochastic Optimization",
  },
  {
    text: "Machine Learning: Online Learning and Probabilistic Graphical Models",
  },
  {
    text: "Generative AI",
  },
];

export default function Home() {
  return (
    <>
      <div className="progress-bar" aria-hidden="true" />
      <Motion />
      <div className="academic-shell">
        <aside className="sidebar">
          <div className="sidebar-inner">
            <a className="sidebar-name" href="#home">
              {profile.englishName}
            </a>
            <nav aria-label="页面导航">
              <a href="#home" data-nav>
                Home
              </a>
              <a href="#biography" data-nav>
                Biography
              </a>
              <a href="#publications" data-nav>
                Publications
              </a>
              <a href="#research" data-nav>
                Research
              </a>
              <a href="#projects" data-nav>
                Projects
              </a>
              <a href="#honors" data-nav>
                Honors
              </a>
              <a href="#contact" data-nav>
                Contact
              </a>
            </nav>
            <div className="sidebar-meta">
              <p>Last updated</p>
              <time dateTime="2026-12-04">December 2026</time>
            </div>
          </div>
        </aside>

        <main className="academic-main" id="home">
          <header className="page-heading" data-reveal>
            <h1>{profile.englishName}</h1>
          </header>

          <section
            className="profile-intro"
            aria-labelledby="profile-title"
            data-reveal
          >
          <img
            className="portrait-placeholder"
            src="./profile.jpg"
            alt="Portrait of Wangzhi Zhou"
            style={{ objectFit: "cover" }}
          />
          <div className="profile-facts" id="profile-title">
            <ul>
              <li>
                <strong>{profile.degree}</strong>
              </li>
              <li>
                <a href="https://www.seu.edu.cn/" target="_blank" rel="noreferrer">
                  {profile.university}
                </a>
              </li>
              <li>{profile.department}</li>
              <li>Expected graduation: {profile.graduation}</li>
              <li>
                Research interests: Dynamic Programming, Statistical Machine Learning, Reinforcement Learning, Generative AI
              </li>
            </ul>
            <p className="profile-links">
              <a href={`mailto:${profile.email}`}>Email</a>
              <span>·</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <span>·</span>
              <a href="#projects">Projects</a>
              <span>·</span>
              <a href="#contact">CV</a>
            </p>
          </div>
        </section>

        <section className="prose-section" id="biography" data-reveal>
          <p>
            Welcome to my homepage! I'm now a 4th undergraduate student in Southeast University. Currently, I focus mainly on dynamic programming, stochastic optimization and statistical machine learning.
            Works have been done are presented below for your reference. Continue to update...
          </p>
          <p>
            I am currently open to undergraduate research, internships, and
            collaborative projects. Please feel free to contact me if our
            interests overlap.
          </p>
        </section>
        <section
          className="content-section"
          id="publications"
          aria-labelledby="publications-title"
          data-reveal
        >
          <h2 id="publications-title">Publications</h2>

          <ol className="project-list">
            {publications.map((publication) => (
              <li key={publication.title}>
                <div className="project-line">
                  <strong>{publication.title}</strong>
                  <span>{publication.year}</span>
                </div>

                <p>{publication.authors}</p>

                <p>
                  <em>{publication.venue}</em>
                </p>

                <div className="resource-links">
                  {publication.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      [{link.label}]
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section
          className="content-section"
          aria-labelledby="news-title"
          data-reveal
        >
          <h2 id="news-title">Recent News</h2>
          <ul className="news-list">
            {news.map((item) => (
              <li key={`${item.date}-${item.content}`}>
                <time>[{item.date}]</time>
                <span>{item.content}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="content-section"
          id="research"
          aria-labelledby="research-title"
          data-reveal
        >
          <h2 id="research-title">Research Interests</h2>
          <p>
            My research interests are still evolving. Currently, I am particularly
            interested in the following interconnected areas:
          </p>
          <ul className="interest-list">
            {interests.map((interest) => (
              <li key={interest.text}>
                {interest.text}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="content-section"
          id="projects"
          aria-labelledby="projects-title"
          data-reveal
        >
          <h2 id="projects-title">Selected Projects</h2>
          <ol className="project-list">
            {projects.map((project) => (
              <li key={project.title}>
                <div className="project-line">
                  <strong>{project.title}</strong>
                  <span>{project.period}</span>
                </div>
                <p>{project.description}</p>
                <div className="resource-links" aria-label={`${project.title} 相关链接`}>
                  {project.links.map((link) => (
                    <a key={link} href={profile.github} target="_blank" rel="noreferrer">
                      [{link}]
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="content-section"
          id="honors"
          aria-labelledby="honors-title"
          data-reveal
        >
          <h2 id="honors-title">Honors &amp; Activities</h2>
          <ul>
            <li><strong>National Scholarship</strong>, Ministry of Education of the People&apos;s Republic of China, 2025.</li>
            <li><strong>Best Paper Finalist</strong>, 2025 IEEE International Conference on Networking, Sensing and Control (ICNSC), 2025, for the paper
            “An Early Termination Strategy for the Distributed Biased Min-Consensus Protocol Under Disturbances.”</li>
          </ul>
        </section>

        <section
          className="content-section contact-section"
          id="contact"
          aria-labelledby="contact-title"
          data-reveal
        >
          <h2 id="contact-title">Contact</h2>
          <address>
            <strong>{profile.englishName}</strong>
            <br />
            {profile.department}
            <br />
            {profile.university}
            <br />
            Nanjing, Jiangsu, China
            <br />
            Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </address>
        </section>

        <footer data-reveal>
          <p>
            Page maintained by {profile.englishName}. Inspired by the clarity
            and structure of classic academic homepages.
          </p>
        </footer>
      </main>
      </div>
    </>
  );
}
