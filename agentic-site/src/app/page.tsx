const analysisHighlights = [
  {
    title: "Cadre aeriene și zoom-uri fluide",
    content:
      "Topul TikTok valorifică drone sau unghiuri înalte pentru a surprinde suprafața panourilor, apoi zoom către jetul de apă sub presiune pentru a sublinia eficiența curățării.",
  },
  {
    title: "Contrast vizual evident",
    content:
      "Cele mai vizualizate clipuri alternează între panouri prăfuite și rezultatul lucios, folosind wipe-uri rapide și macro-uri cu picături pe suprafața fotovoltaică.",
  },
  {
    title: "Ritm alert sincronizat pe beat",
    content:
      "Montajul respectă tempo-ul piesei din fundal, tăieturile fiind aliniate pe ritm pentru a menține atenția timp de 10-15 secunde.",
  },
  {
    title: "Elemente de încredere",
    content:
      "Text peste video cu certificări, ani de experiență și echipamente profesionale, plus overlay cu date de contact pentru lead-uri imediate.",
  },
];

const localizationAngles = [
  {
    label: "Context local",
    detail:
      "Menționează clima continentală din Republica Moldova și depunerile de praf agricol care reduc randamentul panourilor cu până la 30%.",
  },
  {
    label: "Încredere",
    detail:
      "Subliniază cei 15 ani de experiență și statutul Bubble Clean SRL ca partener premium pentru ferme fotovoltaice și prosumatori urbani.",
  },
  {
    label: "Rezultat rapid",
    detail:
      "Include un timer grafic (0-15 secunde) care arată cât durează o sesiune de spălare pentru un string standard de panouri.",
  },
  {
    label: "Apel la acțiune",
    detail:
      "Contact vizibil 079 535 178 și URL cleanexpert.md afișate în colț inferior stânga pe toată durata.",
  },
];

const storyboard = [
  {
    time: "0-3 sec",
    shot:
      "Cadru aerian scurt cu instalația fotovoltaică acoperită de praf; text: \"Bubble Clean SRL - 15 ani de expertiză în Moldova\".",
  },
  {
    time: "3-6 sec",
    shot:
      "Close-up cu spălarea lină folosind perie rotativă cu apă osmozată; text overlay: \"Curățare fără zgârieturi, randament +30%\".",
  },
  {
    time: "6-10 sec",
    shot:
      "Split-screen înainte / după, sincronizat pe beat; animație discretă cu săgeți ce indică diferența de strălucire.",
  },
  {
    time: "10-13 sec",
    shot:
      "Zoom-out pe panouri impecabile, apare banner cu \"Servicii în toată țara - Răspuns în 24h\".",
  },
  {
    time: "13-15 sec",
    shot:
      "Cadru final cu logo Bubble Clean SRL, contact \"079 535 178\" și \"cleanexpert.md\", plus CTA: \"Programează spălarea panourilor\".",
  },
];

const aiVideoPrompt = `Realistic 15-second cinematic video showcasing professional solar panel cleaning for Bubble Clean SRL in the Republic of Moldova.
- no human faces, focus on equipment and reflections on panels
- opening aerial shot of dusty solar farm transitioning into detailed cleaning close-ups
- highlight spotless before/after results with split-screen effect synced to upbeat inspirational music
- display overlay text in Romanian: "Bubble Clean SRL - 15 ani experiență" then "Curățare profesională panouri solare - 079 535 178 - cleanexpert.md"
- emphasize local Moldovan landscape in the background (rolling hills, vineyards)
- maintain bright natural daylight with subtle water droplets sparkling
- end with logo placeholder and call-to-action "Programează spălarea azi"
- aspect ratio 9:16 vertical, optimized for TikTok, seamless transitions, smooth camera motion`;

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_55%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-20 pt-24 sm:px-12 lg:px-16">
          <span className="w-fit rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Bubble Clean SRL - 15 ani experiență
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Analiza trendurilor TikTok pentru spălarea panourilor solare și
            prompt video AI dedicat Pieței Republicii Moldova.
          </h1>
          <p className="max-w-3xl text-lg text-slate-200/80">
            Compania Bubble Clean SRL combină 15 ani de practică în curățarea
            sistemelor fotovoltaice cu monitorizare video pentru a livra
            rezultate spectaculoase. Mai jos găsești insight-urile extrase din
            cele mai urmărite clipuri globale și un prompt complet pentru a
            genera un video AI realist, optimizat pentru TikTok.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200/70">
            <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">
              Tel: 079 535 178
            </span>
            <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">
              cleanexpert.md
            </span>
            <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-3 py-1">
              Servicii 100% adaptate Moldovei
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 sm:px-12 lg:px-16">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold text-cyan-200">
            Ce funcționează în cele mai vizualizate clipuri de spălare a
            panourilor solare
          </h2>
          <p className="mt-3 text-base text-slate-200/80">
            Analiză realizată ca analist video senior, cu 15 ani de experiență,
            pe baza conținutului recomandat din TikTok Studio pentru nișa cunoscută drept solar panel cleaning.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {analysisHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-lg shadow-cyan-900/30"
              >
                <h3 className="text-lg font-semibold text-cyan-200">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/75">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-slate-800/60 p-8 backdrop-blur">
            <h2 className="text-2xl font-semibold text-cyan-200">
              Adaptare strategică pentru Republica Moldova
            </h2>
            <p className="mt-3 text-base text-slate-200/80">
              Recomandări pentru ca mesajul să rezoneze cu prosumatorii și
              operatorii de parcuri fotovoltaice din țară.
            </p>
            <div className="mt-6 space-y-5">
              {localizationAngles.map((angle) => (
                <div
                  key={angle.label}
                  className="rounded-2xl border border-cyan-400/20 bg-slate-950/50 p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
                    {angle.label}
                  </p>
                  <p className="mt-2 text-sm text-slate-200/75">
                    {angle.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-cyan-400/20 bg-slate-950/80 p-8">
            <div>
              <h3 className="text-xl font-semibold text-cyan-200">
                Ton și stil de comunicare
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200/75">
                <li>
                  - Profesional și energic, cu accent pe rezultate și siguranță.
                </li>
                <li>
                  - Termeni tehnici accesibili: curățare cu apă osmozată,
                  randament fotovoltaic.
                </li>
                <li>
                  - Muzică instrumentală motivațională, 112-120 BPM, fără voci.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-6 text-sm text-cyan-100">
              <p>
                Overlay recomandat pe tot clipul:{" "}
                <span className="font-semibold">
                  Bubble Clean SRL - 079 535 178 - cleanexpert.md
                </span>
                , poziționat discret în colțul stânga jos cu iconiță de telefon
                și simbol solar minimal.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold text-cyan-200">
            Storyboard recomandat pentru video TikTok (15 secunde)
          </h2>
          <div className="mt-6 space-y-4">
            {storyboard.map((frame) => (
              <div
                key={frame.time}
                className="flex flex-col gap-2 rounded-2xl border border-slate-500/40 bg-slate-950/60 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <span className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
                  {frame.time}
                </span>
                <p className="text-sm text-slate-200/75 sm:max-w-[70%]">
                  {frame.shot}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-cyan-400/30 bg-slate-950/80 p-8">
          <h2 className="text-2xl font-semibold text-cyan-200">
            Prompt complet pentru generarea video AI (9:16, TikTok-ready)
          </h2>
          <p className="mt-3 text-base text-slate-200/80">
            Copiază promptul de mai jos într-un generator video AI (Gen-2,
            Pika, Runway, etc.) pentru a obține un clip realist fără fețe umane.
          </p>
          <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-cyan-400/30 bg-slate-900/80 p-6 text-sm leading-relaxed text-cyan-100">
{aiVideoPrompt}
          </pre>
        </section>

        <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/15 via-slate-900 to-slate-950 p-8 text-slate-100 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-cyan-100">
              Pregătit să ridicăm randamentul panourilor tale?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-200/80">
              Bubble Clean SRL oferă curățare profesională cu apă osmozată,
              monitorizare video și raport foto înainte/după pentru fiecare
              client din Republica Moldova.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <a
              href="tel:079535178"
              className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Sună acum 079 535 178
            </a>
            <a
              href="https://cleanexpert.md"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cyan-300 px-6 py-3 font-semibold transition hover:bg-cyan-300/10"
            >
              Vizitează cleanexpert.md
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-slate-950/70 py-8 text-center text-xs text-slate-400">
        Bubble Clean SRL - Spălare profesională panouri solare - Republica
        Moldova
      </footer>
    </div>
  );
}
