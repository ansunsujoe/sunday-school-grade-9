import Image from "next/image";
import { Callout, LessonSection, Scripture } from "@/components/lesson";
import { SectionTracker } from "@/components/lesson-client";
import { ContentPage } from "../content-page";

// Scripture is quoted from the KJV.

// Numbered in order, matching the pins on the map.
const STOPS = [
  { id: "antioch", name: "Antioch", place: "Syria", today: "Türkiye", travel: "Starting point: Paul’s home church", stayed: "“Some time”", read: "Acts 18:22–23" },
  { id: "galatia", name: "Galatia & Phrygia", place: "Central Asia Minor", today: "Türkiye", travel: "By land: Overland, church by church", stayed: "One town after another", read: "Acts 18:23" },
  { id: "ephesus", name: "Ephesus", place: "Province of Asia", today: "Türkiye", travel: "By land: Through “the upper coasts”", stayed: "About three years", read: "Acts 18:24–19:41" },
  { id: "macedonia", name: "Macedonia", place: "Province of Macedonia", today: "Greece", travel: "By sea: Crossed over after the uproar", stayed: "Long enough to visit “those parts”", read: "Acts 20:1–2" },
  { id: "greece", name: "Greece", place: "Achaia", today: "Greece", travel: "By land: South from Macedonia", stayed: "Three months", read: "Acts 20:2–3" },
  { id: "philippi", name: "Philippi", place: "Province of Macedonia", today: "Greece", travel: "By land: Back north, away from a plot", stayed: "Through the days of unleavened bread", read: "Acts 20:3–6" },
  { id: "troas", name: "Troas", place: "Province of Asia", today: "Türkiye", travel: "By sea: Five days’ sail from Philippi", stayed: "Seven days", read: "Acts 20:6–12" },
  { id: "assos", name: "Assos", place: "Province of Asia", today: "Türkiye", travel: "By land: Paul walked; the others sailed", stayed: "Just long enough to board", read: "Acts 20:13–14" },
  { id: "mitylene", name: "Mitylene", place: "The island of Lesbos", today: "Greece", travel: "By sea: The first day’s sail", stayed: "One night", read: "Acts 20:14" },
  { id: "trogyllium", name: "Trogyllium", place: "Coast of Asia, facing Samos", today: "Türkiye", travel: "By sea: Past Chios and Samos", stayed: "One night (“tarried”)", read: "Acts 20:15–16" },
  { id: "miletus", name: "Miletus", place: "Province of Asia", today: "Türkiye", travel: "By sea: Sailed past Ephesus", stayed: "Long enough to send for the elders", read: "Acts 20:15–38" },
  { id: "patara", name: "Patara", place: "Lycia", today: "Türkiye", travel: "By sea: By way of Coos and Rhodes", stayed: "Long enough to change ships", read: "Acts 21:1–2" },
  { id: "tyre", name: "Tyre", place: "Phoenicia, in Syria", today: "Lebanon", travel: "By sea: Open sea, past Cyprus", stayed: "Seven days", read: "Acts 21:3–6" },
  { id: "ptolemais", name: "Ptolemais", place: "Phoenicia", today: "Israel (Akko)", travel: "By sea: The last leg by ship", stayed: "One day", read: "Acts 21:7" },
  { id: "caesarea", name: "Caesarea", place: "Judaea", today: "Israel", travel: "By land: The next day, down the coast", stayed: "“Many days”", read: "Acts 21:8–14" },
  { id: "jerusalem", name: "Jerusalem", place: "Judaea", today: "Israel", travel: "By land: Up into the hills", stayed: "Received gladly", read: "Acts 21:15–17" },
] as const;

const FACTS = [
  { value: "About 4 years", label: "Roughly AD 53–57" },
  { value: "3 years", label: "In Ephesus (Acts 20:31)" },
  { value: "16 stops", label: "From Antioch to Jerusalem" },
  { value: "3 letters", label: "1 & 2 Corinthians, Romans" },
];

/** One stop on the journey: where it is, how Paul got there, and how long he stayed. */
function Stop({ id, children }: { id: (typeof STOPS)[number]["id"]; children: React.ReactNode }) {
  const index = STOPS.findIndex((s) => s.id === id);
  const stop = STOPS[index];
  return (
    <LessonSection id={id} number={index + 1} title={stop.name} read={stop.read}>
      <ul className="not-prose mb-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-400">
        <li>
          {stop.place}, today {stop.today}
        </li>
        <li>{stop.travel}</li>
        <li>Stayed: {stop.stayed}</li>
      </ul>
      {children}
    </LessonSection>
  );
}

export default function Lesson8Page() {
  return (
    <ContentPage
      slug="lesson-8"
      aside={
        // Sixteen stops can be taller than a laptop screen, so the list scrolls on its own.
        <div className="hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block">
          <SectionTracker
            title="Paul’s 3rd Missionary Journey"
            stops={STOPS.map(({ id, name }) => ({ id, label: name }))}
          />
        </div>
      }
    >
      <Callout label="The big idea">
        On this journey Paul mostly went back to churches he had already started in his first two
        missionary journeys, to build them up. He stayed about three years in Ephesus, and the word of
        God spread through that whole region. Then he headed for Jerusalem. In city after city he was
        warned that prison was waiting for him there, and he went anyway.
      </Callout>

      <dl className="my-6 grid grid-cols-2 gap-2 xl:grid-cols-4">
        {FACTS.map((f) => (
          <div key={f.value} className="flex flex-col rounded-xl border border-line bg-wash p-3">
            <dt className="order-last text-sm text-slate-400">{f.label}</dt>
            <dd className="font-display text-xl font-semibold text-amber-200">{f.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-8 mb-4 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
        The journey at a glance
      </h2>
      <figure className="mb-6">
        {/* On a phone the map keeps a readable size and scrolls sideways. */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Map of Paul’s 3rd missionary journey"
          className="overflow-x-auto rounded-2xl border border-line"
        >
          <Image
            src="/content/lesson-8-map.png"
            alt="Map of Paul’s route: from Antioch by land through Galatia and Phrygia to Ephesus, by sea to Macedonia, south to Corinth and back to Philippi, then by sea along the coast of Asia to Patara, across to Tyre, and down the coast to Jerusalem."
            width={2011}
            height={1600}
            sizes="(min-width: 1024px) 70vw, (min-width: 768px) 100vw, 720px"
            className="h-auto w-full min-w-[720px] md:min-w-0"
          />
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-7 border-t-2 border-[#b0683a]" aria-hidden /> By land
          </span>
          <span className="flex items-center gap-2">
            <span className="w-7 border-t-2 border-dashed border-[#b0683a]" aria-hidden /> By sea
          </span>
          <span className="flex items-center gap-2">
            <span className="w-7 border-t-2 border-dotted border-[#5f8fb0]" aria-hidden /> Others’ trips
            (Apollos; the Ephesian elders)
          </span>
          <span>Numbers match the stops below.</span>
          <span className="md:hidden">Swipe to see the whole map.</span>
        </figcaption>
      </figure>
      <ol className="mb-10 grid gap-2 sm:grid-cols-2">
        {STOPS.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="group flex h-full items-start gap-3 rounded-xl border border-line bg-wash p-3 transition hover:border-amber-400/30 hover:bg-amber-400/[0.04]"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-night-700 text-sm font-bold text-amber-200 ring-1 ring-amber-400/20 transition group-hover:bg-amber-400 group-hover:text-ink">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-slate-100">{s.name}</span>
                <span className="block text-sm text-slate-400">{s.place}</span>
                <span className="mt-1 block text-xs font-medium text-amber-200/70">{s.read}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="space-y-10">
        <Stop id="antioch">
          <ul>
            <li>
              Paul’s home church, where believers were first called Christians (11:26) and where Paul and
              Barnabas were sent out on the first journey (13:1–3).
            </li>
            <li>Paul had just gotten back from his second journey. He stayed a while, then set out again.</li>
          </ul>
        </Stop>

        <Stop id="galatia">
          <ul>
            <li>
              Paul went town by town through churches he started on his first journey: Derbe, Lystra (where
              Paul healed a lame man and the crowd thought he and Barnabas were gods, Acts 14), Iconium,
              and Antioch of Pisidia.
            </li>
            <li>He went to strengthen the believers who were already there.</li>
          </ul>
          <Scripture cite="Acts 18:23">
            And after he had spent some time there, he departed, and went over all the country of Galatia
            and Phrygia in order, strengthening all the disciples.
          </Scripture>
        </Stop>

        <Stop id="ephesus">
          <p>
            Capital of the province of Asia and home of the great temple of Diana. Paul stayed about{" "}
            <strong>three years</strong>, longer than anywhere else.
          </p>

          <h3>Apollos (18:24–28)</h3>
          <p>
            Before Paul arrived, a gifted preacher from Alexandria came to town. He knew the Scriptures
            well and preached with passion, but he only knew about John’s baptism. Priscilla and Aquila
            heard him in the synagogue, took him aside privately, and explained the way of God more
            clearly. Apollos listened, then went on to Corinth, where he was a big help to the believers.
          </p>

          <h3>Twelve disciples (19:1–7)</h3>
          <p>
            They had never heard of the Holy Ghost. Paul baptized them in Jesus’ name and laid hands on
            them, and the Holy Ghost came on them.
          </p>
          <Callout label="Two baptisms" tone="violet">
            <div className="grid gap-5 xl:grid-cols-2">
              <div>
                <p className="mb-1">
                  <strong>The baptism of John</strong>
                </p>
                <p>
                  A baptism of repentance (Acts 19:4). The person being baptized admits they are a sinner
                  who needs to turn away from sin. It pointed ahead to Jesus, the one coming after John.
                </p>
              </div>
              <div>
                <p className="mb-1">
                  <strong>Baptism in the name of Jesus</strong>
                </p>
                <p>
                  We are baptized into his death and buried with him. Our old man is crucified with him, so
                  we are no longer slaves to sin and we rise to walk in newness of life (Romans 6:3–6). We
                  admit that Jesus has taken that sin nature from us.
                </p>
              </div>
            </div>
          </Callout>

          <h3>School of Tyrannus (19:8–10)</h3>
          <p>
            After three months in the synagogue, Paul taught there every day for two years, and the whole
            province of Asia heard the gospel.
          </p>

          <h3>Sons of Sceva (19:11–17)</h3>
          <p>
            God did unusual miracles through Paul. Even handkerchiefs and aprons that had touched him were
            taken to sick people, and they were healed. Seven brothers, sons of a Jewish chief priest named
            Sceva, went around casting out evil spirits, and they decided to try Jesus’ name like a magic
            word: <em>“We adjure you by Jesus whom Paul preacheth.”</em>
          </p>
          <Scripture cite="Acts 19:15">
            And the evil spirit answered and said, Jesus I know, and Paul I know; but who are ye?
          </Scripture>
          <p>
            Then the man jumped on all seven and beat them so badly that they ran out of the house naked
            and wounded. Word spread all over Ephesus, people were afraid, and the name of Jesus was
            honored.
          </p>

          <h3>Burned books (19:18–20)</h3>
          <p>
            After the Sceva story, many new believers came forward and confessed what they had been doing.
            People who had practiced magic brought their books and burned them where everyone could see.
            Someone added up what they were worth: <strong>50,000 pieces of silver</strong>, more than a
            lifetime of wages. They could have sold them. They burned them instead.
          </p>
          <Scripture cite="Acts 19:20">So mightily grew the word of God and prevailed.</Scripture>

          <h3>Paul’s plan (19:21)</h3>
          <p>Go through Macedonia and Greece, then to Jerusalem, and after that to Rome.</p>

          <h3>The riot (19:23–41)</h3>
          <p>
            Demetrius, a silversmith who made shrines of Diana, was losing business because so many people
            were turning to Jesus. He stirred up the other craftsmen, and soon the whole city. A crowd
            dragged two of Paul’s companions into the theatre and shouted{" "}
            <em>“Great is Diana of the Ephesians”</em> for about two hours, though most of them didn’t even
            know why they were there. Finally the town clerk calmed them down and sent everyone home.
          </p>
        </Stop>

        <Stop id="macedonia">
          <ul>
            <li>
              After the riot, Paul said goodbye to the disciples and went around the churches of Macedonia,
              such as Philippi, Thessalonica, and Berea, encouraging them.
            </li>
            <li>
              He most likely wrote <strong>2 Corinthians</strong> during this time.
            </li>
          </ul>
        </Stop>

        <Stop id="greece">
          <ul>
            <li>
              Three months, most likely in Corinth. He probably wrote <strong>Romans</strong> here.
            </li>
            <li>
              He was about to sail for Syria when he found out about a plot to kill him, so he went back
              north through Macedonia instead.
            </li>
          </ul>
        </Stop>

        <Stop id="philippi">
          <ul>
            <li>The first church Paul started in Europe (Acts 16).</li>
            <li>
              The story switches to “we” here. <strong>Luke</strong>, who wrote Acts, joins Paul again.
            </li>
          </ul>
        </Stop>

        <Stop id="troas">
          <h3>Eutychus (20:7–12)</h3>
          <p>
            On the first day of the week the church met in an upstairs room lit with lots of lamps to break
            bread. Paul was leaving the next morning, so he kept preaching until midnight. A young man named
            Eutychus was sitting in the window. The longer Paul talked, the sleepier he got, until he fell
            asleep and dropped from the third floor. They picked him up dead.
          </p>
          <Scripture cite="Acts 20:10">
            And Paul went down, and fell on him, and embracing him said, Trouble not yourselves; for his
            life is in him.
          </Scripture>
          <p>
            Paul ran downstairs, threw himself on him, held him, and told everyone not to worry, because his
            life was in him. They went back upstairs, broke bread, and Paul kept talking until sunrise.
            Eutychus went home alive.
          </p>
        </Stop>

        <Stop id="assos">
          <ul>
            <li>
              The others sailed around, but Paul walked the 20 miles by himself. Luke doesn’t say why.
            </li>
          </ul>
        </Stop>

        <Stop id="mitylene">
          <ul>
            <li>The first night’s stop, on the island of Lesbos.</li>
          </ul>
        </Stop>

        <Stop id="trogyllium">
          <ul>
            <li>They sailed past Chios and Samos and stopped for the night at Trogyllium.</li>
            <li>
              Paul skipped Ephesus on purpose. He was hurrying to reach Jerusalem by Pentecost.
            </li>
          </ul>
        </Stop>

        <Stop id="miletus">
          <p>
            Paul sent for the elders of Ephesus, about 30 miles away. His talk to them is the only speech in
            Acts he gives to church leaders.
          </p>
          <ul>
            <li>
              <strong>Looking back.</strong> He had served them humbly and held back nothing that would help
              them.
            </li>
            <li>
              <strong>Looking ahead.</strong> In every city he was warned that prison was waiting in
              Jerusalem. He still wanted to finish his course with joy.
            </li>
            <li>
              <strong>A warning.</strong> Watch over the flock. False teachers would come from outside the
              church and from inside it.
            </li>
          </ul>
          <Scripture cite="Acts 20:24">
            But none of these things move me, neither count I my life dear unto myself, so that I might
            finish my course with joy, and the ministry, which I have received of the Lord Jesus, to testify
            the gospel of the grace of God.
          </Scripture>
          <ul>
            <li>
              He quoted Jesus, <em>“It is more blessed to give than to receive,”</em> words that aren’t in
              any of the Gospels.
            </li>
            <li>They prayed, cried, and walked him to the ship, knowing they wouldn’t see him again.</li>
          </ul>
        </Stop>

        <Stop id="patara">
          <ul>
            <li>
              They stopped at Coos and Rhodes, then at Patara switched to a ship sailing straight across the
              open sea to Phoenicia.
            </li>
          </ul>
        </Stop>

        <Stop id="tyre">
          <ul>
            <li>They passed south of Cyprus and stayed seven days while the ship unloaded.</li>
            <li>The believers, through the Spirit, begged Paul not to go to Jerusalem.</li>
            <li>Whole families, kids too, walked him to the beach and knelt there to pray with him.</li>
          </ul>
        </Stop>

        <Stop id="ptolemais">
          <ul>
            <li>The last stop by sea. They spent one day with the believers there.</li>
          </ul>
        </Stop>

        <Stop id="caesarea">
          <p>They stayed with Philip the evangelist, one of the seven men chosen to serve in Acts 6.</p>

          <h3>Agabus and the belt (21:10–14)</h3>
          <p>
            A prophet named Agabus came down from Judaea. He took Paul’s belt and tied up his own hands and
            feet with it. Then he said the Holy Ghost was showing him that the Jews in Jerusalem would tie up
            the man who owned this belt and hand him over to the Gentiles. Everyone there, Luke included,
            cried and begged Paul not to go. Paul asked why they were breaking his heart. He was ready to be
            tied up, and even to die in Jerusalem, for the name of the Lord Jesus.
          </p>
          <Scripture cite="Acts 21:13">
            Then Paul answered, What mean ye to weep and to break mine heart? for I am ready not to be bound
            only, but also to die at Jerusalem for the name of the Lord Jesus.
          </Scripture>
          <p>
            When they couldn’t change his mind, they stopped and said,{" "}
            <em>“The will of the Lord be done.”</em>
          </p>
        </Stop>

        <Stop id="jerusalem">
          <ul>
            <li>They stayed with Mnason, an early disciple, and the believers welcomed them gladly.</li>
            <li>
              A few days later Agabus’s warning came true, and Paul was seized in the temple (21:27–33).
            </li>
          </ul>
        </Stop>
      </div>
    </ContentPage>
  );
}
