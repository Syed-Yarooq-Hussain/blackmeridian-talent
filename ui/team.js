const members = [
  ['Alex Weber', 'Beratung & Vertrieb', 'Ich bin dein erster Ansprechpartner. Gemeinsam besprechen wir, was du vorhast und wie wir dich dabei unterstützen können.'],
  ['Lea Santos', 'Social Media & Kundenbetreuung', 'Ich plane mit dir die Inhalte für deine Kanäle, stimme Beiträge mit dir ab und bin im Alltag für dich erreichbar.'],
  ['Milan Berger', 'Content & Design', 'Ich gestalte Posts, Stories und Grafiken, die zu deiner Marke passen.'],
  ['Sofia Moretti', 'Fotografie', 'Ich fotografiere Menschen, Produkte und Live-Events für deinen Auftritt auf der Website und in den sozialen Medien.'],
  ['Noah Fischer', 'Videografie & Videoschnitt', 'Ich begleite dich mit der Kamera und schneide aus den Aufnahmen Reels, Interviews und Eventclips.'],
];

export function teamSection() {
  return `<section id="team" class="team-section section" lang="de" aria-labelledby="team-heading">
    <div class="team-intro" data-reveal><span class="eyebrow">Das Team</span>
      <h2 id="team-heading">Die Menschen <em>dahinter.</em></h2><p class="team-company">Black Meridian Consulting Sales</p>
      <p class="team-draft-note">Die Namen sind Beispiele für den Entwurf.</p>
    </div>
    <div class="team-list">${members.map(([name, role, description], i) => `<article class="team-member" data-reveal>
      <span class="team-number" aria-hidden="true">0${i + 1}</span>
      <div class="team-identity"><h3>${name}</h3><p class="team-role">${role}</p></div>
      <p class="team-description">${description}</p>
    </article>`).join('')}</div>
  </section>`;
}
