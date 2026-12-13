import { Callout, LessonSection, Scripture } from "@/components/lesson";
import { SectionTracker } from "@/components/lesson-client";
import { ContentPage } from "../content-page";

// Scripture is quoted from the KJV, matching the wording of the lesson notes.

const SECTIONS = [
  { id: "secret-advent", label: "The Secret Advent", detail: "Jesus gathers the Bride", read: "1 Thessalonians 4:14–18" },
  { id: "look-for-him", label: "Those who look for Him", detail: "Watchful, or caught by surprise", read: "Hebrews 9:28; Revelation 3:3" },
  { id: "twinkling", label: "In the twinkling of an eye", detail: "Raised and transformed", read: "1 Corinthians 15:51–52" },
  { id: "names", label: "The names of the Bride", detail: "The most glorious group", read: "Revelation 21:2; Ephesians 5:27" },
  { id: "jesus-spoke", label: "Jesus spoke of it", detail: "The days of Noe and two servants", read: "Matthew 24:36–51" },
];

const NAMES = [
  { name: "The Bride of Christ", read: "Revelation 21:2" },
  { name: "The glorious Church", read: "Ephesians 5:27" },
  { name: "The victorious manchild", read: "Revelation 12:5" },
  { name: "The chaste virgin", read: "2 Corinthians 11:2" },
  { name: "The Body of Christ", read: "Ephesians 1:23" },
  { name: "New Jerusalem and Zion", read: "Hebrews 12:22; Revelation 21:2; 14:1–5" },
];

export default function Lesson9Page() {
  return (
    <ContentPage
      slug="lesson-9"
      aside={
        <div className="hidden lg:block">
          <SectionTracker
            title="The Secret Advent"
            stops={SECTIONS.map(({ id, label, detail }) => ({ id, label, detail }))}
          />
        </div>
      }
    >
      <Callout label="The big idea">
        After His resurrection, Jesus was seen of His disciples for forty days and was then taken up to
        heaven. He will come again the second time. When we look carefully at the many passages that
        speak of His Second Coming, we see that it comprises three parts: the{" "}
        <strong>Secret Advent</strong>, the <strong>Harvest</strong>, and the{" "}
        <strong>Public Advent</strong>. This lesson covers the first part, the Secret Advent.
      </Callout>

      <h2 className="mt-8 mb-4 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
        The lesson at a glance
      </h2>
      <ol className="mb-10 grid gap-2 sm:grid-cols-2">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="group flex h-full items-start gap-3 rounded-xl border border-line bg-wash p-3 transition hover:border-amber-400/30 hover:bg-amber-400/[0.04]"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-night-700 text-sm font-bold text-amber-200 ring-1 ring-amber-400/20 transition group-hover:bg-amber-400 group-hover:text-ink">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-slate-100">{s.label}</span>
                <span className="block text-sm text-slate-400">{s.detail}</span>
                <span className="mt-1 block text-xs font-medium text-amber-200/70">{s.read}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="space-y-10">
        <LessonSection
          id="secret-advent"
          number={1}
          title="The Secret Advent"
          read="1 Corinthians 15:51–52; 1 Thessalonians 4:14–18"
        >
          <p>
            At the Secret Advent, Jesus comes to gather <strong>the Bride</strong>, who are the
            perfected New Testament saints.
          </p>
          <Scripture cite="1 Thessalonians 4:16–17">
            For the Lord himself shall descend from heaven with a shout, with the voice of the archangel,
            and with the trump of God: and the dead in Christ shall rise first: then we which are alive
            and remain shall be caught up together with them in the clouds, to meet the Lord in the air:
            and so shall we ever be with the Lord.
          </Scripture>
        </LessonSection>

        <LessonSection
          id="look-for-him"
          number={2}
          title="Those Who Look for Him"
          read="Hebrews 9:28; Revelation 3:3"
        >
          <p>
            Jesus will come for those who “look for” Him. In the original tongue, this is said of those
            who are <em>ardently</em> looking for Him.
          </p>
          <Scripture cite="Hebrews 9:28">
            So Christ was once offered to bear the sins of many; and unto them that look for him shall he
            appear the second time without sin unto salvation.
          </Scripture>
          <p>
            But to those who are not watchful, His coming will be <strong>sudden and unexpected</strong>,
            like a thief.
          </p>
          <Scripture cite="Revelation 3:3">
            …If therefore thou shalt not watch, I will come on thee as a thief, and thou shalt not know
            what hour I will come upon thee.
          </Scripture>
        </LessonSection>

        <LessonSection
          id="twinkling"
          number={3}
          title="In the Twinkling of an Eye"
          read="1 Corinthians 15:51–52"
        >
          <p>At the Secret Coming of Jesus, two things will happen:</p>
          <ol>
            <li>
              The perfected saints who <strong>died in Christ</strong> will be raised to life first.
            </li>
            <li>
              Then the perfected saints who are <strong>alive</strong> will be transformed.
            </li>
          </ol>
          <p>
            Both groups will gather together in the air. These two occurrences will take place in the
            twinkling of an eye.
          </p>
          <Scripture cite="1 Corinthians 15:51–52">
            Behold, I shew you a mystery; We shall not all sleep, but we shall all be changed, in a
            moment, in the twinkling of an eye, at the last trump: for the trumpet shall sound, and the
            dead shall be raised incorruptible, and we shall be changed.
          </Scripture>
        </LessonSection>

        <LessonSection
          id="names"
          number={4}
          title="The Names of the Bride"
          read="Revelation 21:2; Ephesians 5:27; Revelation 12:5"
        >
          <p>The Word of God gives various names to these two groups:</p>
          <div className="not-prose my-6 overflow-hidden rounded-2xl border border-line">
            <div className="grid grid-cols-2 bg-wash text-xs font-semibold tracking-[0.15em] uppercase">
              <p className="px-4 py-2.5 text-amber-300/80">Name</p>
              <p className="px-4 py-2.5 text-violet-300/90">Where to read it</p>
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {NAMES.map((n) => (
                <li key={n.name} className="grid grid-cols-2 text-base sm:text-lg">
                  <span className="px-4 py-3 font-medium text-slate-50">{n.name}</span>
                  <span className="border-l border-line-subtle px-4 py-3 text-slate-300">{n.read}</span>
                </li>
              ))}
            </ul>
          </div>
          <p>They are the most glorious group.</p>
        </LessonSection>

        <LessonSection
          id="jesus-spoke"
          number={5}
          title="Jesus Spoke of His Secret Coming"
          read="Matthew 24:36–51"
        >
          <p>Jesus Himself spoke of His Secret Coming.</p>
          <ul>
            <li>
              <strong>The days of Noe.</strong> He compared it to the days of Noe, when people were
              eating, drinking and marrying until the flood came and took them all away (24:37–39).
            </li>
            <li>
              <strong>One taken, the other left.</strong> Two will be in the field and two at the mill,
              one taken and the other left (24:40–41).
            </li>
            <li>
              <strong>Two servants.</strong> He ended with two servants: one faithful and found ready,
              and one who said in his heart, <em>“My lord delayeth his coming”</em> (24:45–51).
            </li>
          </ul>
          <Scripture cite="Matthew 24:44">
            Therefore be ye also ready: for in such an hour as ye think not the Son of man cometh.
          </Scripture>
        </LessonSection>

        <LessonSection id="memory-verse" title="Memory verse" read="1 Thessalonians 5:23–24">
          <Callout label="1 Thessalonians 5:23–24 · KJV" tone="sky">
            <em>“And the very God of peace sanctify you wholly; and I pray God your whole spirit and soul and body be preserved blameless unto the coming of our Lord Jesus Christ. Faithful is he that calleth you, who also will do it.”</em>
          </Callout>
        </LessonSection>
      </div>
    </ContentPage>
  );
}
