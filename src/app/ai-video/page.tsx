import { Schema } from "@once-ui-system/core";
import { about, baseURL, person } from "@/resources";
import {
  type AiVideo,
  type AiVideoGroup,
  aiCvPath,
  aiVideoGroups,
  aiVideoPath,
  aiVideoTools,
  driveFolder,
  featuredFilm,
  higgsfieldProfile,
} from "@/resources/ai-video";
import { ContactSection, Section } from "@/components/sections";
import { VideoFrame } from "@/components/aivideo/VideoFrame";
import { pageMetadata } from "@/utils/metadata";
import styles from "./page.module.scss";

const title = `AI video — ${person.name}`;
const description =
  "Short films, animation, ads and gameplay concepts written, directed, generated and edited by Aghyad Ghziel.";

export async function generateMetadata() {
  return pageMetadata({
    title,
    description,
    baseURL: baseURL,
    image: featuredFilm.poster,
    path: aiVideoPath,
  });
}

function GroupSection({ group }: { group: AiVideoGroup }) {
  return (
    <Section id={group.id} title={group.title} description={group.description} divider>
      <div className={`${styles.grid} ${styles[`grid_${group.id}`] ?? ""}`}>
        {group.videos.map((video) => (
          <Card key={video.slug} video={video} />
        ))}
      </div>
    </Section>
  );
}

function Card({ video }: { video: AiVideo }) {
  return (
    <article className={`${styles.card} ${styles[`card_${video.shape}`]}`}>
      <VideoFrame video={video} />
      <div className={styles.cardText}>
        <h3 className={styles.cardTitle}>{video.title}</h3>
        <p className={styles.context}>{video.context}</p>
        <p className={styles.logline}>{video.logline}</p>
        {video.link && (
          <a className={styles.link} href={video.link.href} target="_blank" rel="noreferrer">
            {video.link.label}
          </a>
        )}
      </div>
    </article>
  );
}

export default function AiVideoPage() {
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={aiVideoPath}
        title={title}
        description={description}
        image={featuredFilm.poster}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Section
        eyebrow="AI video"
        title="Films I made with AI."
        description={
          <>
            Short films, animation, ads and game concepts. I write the story, plan the shots, build
            the characters, generate the footage, record the voice and cut it.
          </>
        }
        top
      >
        <div className={styles.links}>
          <a className={styles.primary} href={aiCvPath} download>
            Download the AI video CV
          </a>
          <a className={styles.secondary} href={driveFolder} target="_blank" rel="noreferrer">
            All videos on Google Drive
          </a>
          <a className={styles.secondary} href={higgsfieldProfile} target="_blank" rel="noreferrer">
            Higgsfield profile
          </a>
        </div>
      </Section>

      {/* Order set by Aghyad: ads first, then animation, then the contest film. */}
      {aiVideoGroups.slice(0, 2).map((group) => (
        <GroupSection key={group.id} group={group} />
      ))}

      <Section
        id="short-film"
        title="Short film"
        description="My entry for the Higgsfield Talent Contest."
        divider
      >
        <article className={styles.featured}>
          <VideoFrame video={featuredFilm} large />
          <div className={styles.featuredText}>
            <h3 className={styles.featuredTitle}>{featuredFilm.title}</h3>
            <p className={styles.context}>
              {featuredFilm.context} · {featuredFilm.length}
            </p>
            <p className={styles.featuredLogline}>{featuredFilm.logline}</p>
            {featuredFilm.link && (
              <a
                className={styles.link}
                href={featuredFilm.link.href}
                target="_blank"
                rel="noreferrer"
              >
                {featuredFilm.link.label}
              </a>
            )}
          </div>
        </article>
      </Section>

      {aiVideoGroups.slice(2).map((group) => (
        <GroupSection key={group.id} group={group} />
      ))}

      <Section
        id="tools"
        title="Tools"
        description="What the work above was made with."
        divider
      >
        <ul className={styles.tools}>
          {aiVideoTools.map((group) => (
            <li key={group.title}>
              <h3 className={styles.toolTitle}>{group.title}</h3>
              <p className={styles.toolItems}>{group.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      <ContactSection />
    </>
  );
}
