import { about, baseURL, linkedInUrl, person, siteUrl, whatsappDisplay } from "@/resources";
import {
  aiCv,
  aiCvPath,
  aiVideoGroups,
  aiVideoPath,
  aiVideoTools,
  driveFolder,
  featuredFilm,
  higgsfieldProfile,
} from "@/resources/ai-video";
import { pageMetadata } from "@/utils/metadata";
import styles from "../page.module.scss";

export async function generateMetadata() {
  return pageMetadata({
    title: `AI video CV — ${person.name}, ${aiCv.role}`,
    description: `The AI video CV of ${person.name}: films, ads and animation made with AI, experience, tools and education.`,
    baseURL: baseURL,
    image: featuredFilm.poster,
    path: "/cv/ai-video",
  });
}

/**
 * The AI video CV. Same sheet and print styles as /cv; the content comes from
 * `resources/ai-video.ts`, which also drives /ai-video. The PDF is printed from
 * this page by `tools/print-cv.sh ai-video`.
 */
export default function AiVideoCV() {
  const portfolioUrl = `${siteUrl}${aiVideoPath}`;
  const byGroup = Object.fromEntries(aiVideoGroups.map((group) => [group.id, group.videos]));

  // Same order as the portfolio page: ads, animation, the contest film, then the rest.
  const selected = [
    ...byGroup.ads
      .filter((video) => video.context.startsWith("Client"))
      .map((video) => ({
        name: video.title,
        kind: `Ad · ${video.length}`,
        summary: video.context,
      })),
    {
      name: "Goukaku, Wolfsmoke, I Walked, Hydraulic Uppercut",
      kind: "Animated shorts · 1–1.5 min each",
      summary: "Action and drama in a hand-drawn animated style, made for Higgsfield challenges.",
    },
    {
      name: featuredFilm.title,
      kind: `Short film · ${featuredFilm.length}`,
      summary: featuredFilm.context,
    },
    {
      name: "Zombie survival, Getaway Piano",
      kind: "AI gameplay concepts · 0:30 each",
      summary: "Game ideas presented as footage from a real build, HUD and camera included.",
    },
  ];

  const contactItems = [
    { label: "Email", value: person.email, href: `mailto:${person.email}` },
    { label: "Phone", value: whatsappDisplay, href: `tel:${whatsappDisplay.replace(/\s/g, "")}` },
    { label: "Portfolio", value: "aghyad.site/ai-video", href: portfolioUrl },
    { label: "Videos", value: "Google Drive folder", href: driveFolder },
    { label: "Higgsfield", value: "@aghyadghziel", href: higgsfieldProfile },
    { label: "LinkedIn", value: "in/aghyadghziel", href: linkedInUrl },
    { label: "Location", value: "Riyadh, Saudi Arabia · Remote" },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.sheet}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.name}>{person.name}</h1>
            <p className={styles.role}>{aiCv.role}</p>
            <p className={styles.specialty}>{aiCv.specialty}</p>
          </div>
          <ul className={styles.contact}>
            {contactItems.map((item) => (
              <li key={item.label}>
                <span className={styles.contactLabel}>{item.label}</span>
                {item.href ? (
                  <a href={item.href} className={styles.contactValue}>
                    {item.value}
                  </a>
                ) : (
                  <span className={styles.contactValue}>{item.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <section className={styles.block}>
          <h2 className={styles.blockTitle}>Profile</h2>
          <p className={styles.lead}>{aiCv.profile}</p>
        </section>

        <section className={styles.block}>
          <h2 className={styles.blockTitle}>Selected work</h2>
          <ul className={styles.projects}>
            {selected.map((project) => (
              <li key={project.name}>
                <p className={styles.projectHead}>
                  <span className={styles.projectName}>{project.name}</span>
                  <span className={styles.projectKind}>{project.kind}</span>
                </p>
                <p className={styles.projectSummary}>{project.summary}</p>
              </li>
            ))}
          </ul>
          <p className={styles.projectSummary}>
            Watch all of it at{" "}
            <a className={styles.projectLink} href={portfolioUrl}>
              aghyad.site/ai-video
            </a>{" "}
            or in the{" "}
            <a className={styles.projectLink} href={driveFolder}>
              Google Drive folder
            </a>
          </p>
        </section>

        <section className={styles.block}>
          <h2 className={styles.blockTitle}>Experience</h2>
          {aiCv.experience.map((role) => (
            <article key={role.company} className={styles.role_}>
              <div className={styles.roleHead}>
                <h3 className={styles.company}>{role.company}</h3>
                <span className={styles.timeframe}>{role.timeframe}</span>
              </div>
              <p className={styles.roleTitle}>{role.role}</p>
              <ul className={styles.bullets}>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <div className={styles.columns}>
          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Tools</h2>
            <ul className={styles.skills}>
              {aiVideoTools.map((group) => (
                <li key={group.title}>
                  <span className={styles.skillTitle}>{group.title}</span>
                  <span className={styles.skillTags}>{group.items.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Education</h2>
            <ul className={styles.skills}>
              {about.studies.institutions.slice(0, 1).map((institution) => (
                <li key={institution.name}>
                  <span className={styles.skillTitle}>{institution.name}</span>
                  <span className={styles.skillTags}>{institution.description}</span>
                </li>
              ))}
            </ul>
            <h2 className={`${styles.blockTitle} ${styles.blockTitleSpaced}`}>Languages</h2>
            <p className={styles.skillTags}>{(person.languages ?? []).join(" · ")}</p>
          </section>
        </div>

        <p className={styles.download}>
          <a href={aiCvPath} download>
            Download this CV as PDF
          </a>
        </p>
      </div>
    </main>
  );
}
