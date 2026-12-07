import { siteData } from '../data/siteData.js';

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function iconSvg(id, cls = 'icon') {
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
}

function renderHome() {
  const { hero } = siteData;
  const quickCards = hero.quickCards
    .map(
      (c, i) => `
      <button class="card card--interactive reveal-item" style="--reveal-delay: ${220 + i * 85}ms" type="button" data-tab="${esc(c.tab)}">
        <span class="card__icon card__icon--${esc(c.tone)}">${iconSvg(c.icon)}</span>
        <span class="card__title">${esc(c.title)}</span>
        <span class="card__desc">${esc(c.desc)}</span>
        <span class="card__go" aria-hidden="true">${iconSvg('arrow')}</span>
      </button>`
    )
    .join('');

  return `
    <section class="hero reveal-item" style="--reveal-delay: 60ms" aria-label="紹介と訪問者カウンター">
      <div class="hero__main">
        <span class="eyebrow">${iconSvg('spark')}${esc(hero.eyebrow)}</span>
        <h1 class="hero__title">${esc(hero.headingMain)}<span class="hero__accent">${esc(hero.headingAccent)}</span></h1>
        <p class="hero__lead">${hero.leadLines.map(esc).join('<br />')}</p>
        <div class="actions">
          <button class="btn btn--primary" type="button" data-tab="profile">
            プロフィール ${iconSvg('arrow')}
          </button>
          <button class="btn btn--secondary" type="button" data-tab="gadget">ガジェット</button>
          <button class="btn btn--outlined" type="button" data-tab="links">リンク集</button>
        </div>
      </div>

      <aside class="counter counter--mega" aria-label="訪問者カウンター">
        <img src="${esc(hero.counterUrl)}" alt="訪問者カウンター" />
        <span class="counter__fallback">カウンターを表示できません</span>
      </aside>
    </section>

    <div class="grid grid--3">
      ${quickCards}
    </div>
  `;
}

function renderProfile() {
  const { profile, brand } = siteData;
  const tags = profile.tags
    .map((t) => `<span class="chip">${iconSvg(t.icon)}${esc(t.label)}</span>`)
    .join('');

  const socialGlyph = { x: '𝕏', github: 'GH', discord: 'DC' };
  const socials = profile.socials
    .map(
      (s) => `
      <a class="tile" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
        <span class="tile__badge" aria-hidden="true">${esc(socialGlyph[s.icon] || '↗')}</span>
        <span class="tile__meta">
          <span class="tile__name">${esc(s.name)}</span>
          <span class="tile__handle">${esc(s.handle)}</span>
        </span>
      </a>`
    )
    .join('');

  return `
    <header class="section-head">
      <span class="section-head__icon">${iconSvg('person')}</span>
      <div>
        <h2 class="section-head__title">プロフィール</h2>
        <p class="section-head__sub">自己紹介・活動ジャンル・SNSアカウント</p>
      </div>
    </header>

    <div class="split">
      <div class="card card--profile">
        <div class="avatar"><img src="${esc(brand.avatar)}" alt="${esc(profile.name)}のアイコン" /></div>
        <h3 class="card__title">${esc(profile.name)}</h3>
        <p class="card__desc">${esc(profile.tagline)}</p>
        <div class="chips">${tags}</div>
      </div>

      <div class="stack">
        <article class="card">
          <h3 class="label">自己紹介</h3>
          <p class="body-lg">${profile.bioLines.map(esc).join('<br />')}</p>
        </article>

        <article class="card">
          <h3 class="label">SNS・外部プロフィール</h3>
          <div class="grid grid--2">${socials}</div>
        </article>
      </div>
    </div>
  `;
}

function renderGadgets() {
  const { gadgetGroups } = siteData;
  const filterBtns = [
    `<button class="filter-btn" type="button" data-gadget-filter="all" aria-pressed="true">すべて</button>`,
    ...gadgetGroups.map(
      (g) =>
        `<button class="filter-btn" type="button" data-gadget-filter="${esc(g.id)}" aria-pressed="false">${iconSvg(g.icon)}${esc(g.title)}</button>`
    )
  ].join('');

  const groupsHtml = gadgetGroups
    .map((g) => {
      const cards = g.items
        .map((item) => {
          const cardIcon = item.icon || g.icon;
          const cardTone = item.tone || g.tone;
          const badgesHtml = item.badges
            ? `<div class="badges">${item.badges
                .map(
                  (b) =>
                    `<span class="badge${b.tone === 'tertiary' ? ' badge--tertiary' : ''}">${esc(b.label)}</span>`
                )
                .join('')}</div>`
            : '';

          const specsHtml = item.specs
            ? `<dl class="specs">${item.specs
                .map(
                  (sp) =>
                    `<div class="specs__row"><dt>${esc(sp.label)}</dt><dd>${esc(sp.value)}</dd></div>`
                )
                .join('')}</dl>`
            : '';

          return `
            <article class="card">
              <div class="card__top">
                <span class="card__icon card__icon--${esc(cardTone)}">${iconSvg(cardIcon)}</span>
                ${badgesHtml}
              </div>
              <h4 class="card__title">${esc(item.name)}</h4>
              ${item.role ? `<p class="card__role">${esc(item.role)}</p>` : ''}
              ${item.desc ? `<p class="card__desc">${esc(item.desc)}</p>` : ''}
              ${specsHtml}
            </article>
          `;
        })
        .join('');

      return `
        <section class="group" data-gadget-group="${esc(g.id)}">
          <h3 class="group__title">${iconSvg(g.icon)}${esc(g.title)}</h3>
          <div class="grid grid--${g.columns}">${cards}</div>
        </section>
      `;
    })
    .join('');

  return `
    <header class="section-head">
      <span class="section-head__icon">${iconSvg('devices')}</span>
      <div>
        <h2 class="section-head__title">ガジェット</h2>
        <p class="section-head__sub">普段使っている機材・デバイス・サーバー構成</p>
      </div>
    </header>

    <div class="filter-bar" role="group" aria-label="ガジェットのカテゴリ絞り込み">
      ${filterBtns}
    </div>

    <div class="stack stack--lg">
      ${groupsHtml}
    </div>
  `;
}

function renderLinks() {
  const cards = siteData.links
    .map((l) => {
      const badge = l.secure
        ? `<span class="badge">${iconSvg('external')}外部サイト</span>`
        : `<span class="badge badge--warning">${iconSvg('warning')}注意: HTTP</span>`;

      return `
        <a class="card card--link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" data-secure="${l.secure ? 'true' : 'false'}">
          <div class="card__top">
            <span class="card__title">${esc(l.name)}</span>
            ${badge}
          </div>
          ${l.desc ? `<p class="card__desc">${esc(l.desc)}</p>` : ''}
          <span class="card__url">${esc(l.url)}</span>
        </a>
      `;
    })
    .join('');

  return `
    <header class="section-head">
      <span class="section-head__icon">${iconSvg('link')}</span>
      <div>
        <h2 class="section-head__title">リンク集</h2>
        <p class="section-head__sub">お世話になってる人・おすすめサイトなど</p>
      </div>
    </header>

    <div class="grid grid--2">
      ${cards}
    </div>
  `;
}

export function renderAllPanels() {
  const homeEl = document.getElementById('panel-home');
  const profileEl = document.getElementById('panel-profile');
  const gadgetEl = document.getElementById('panel-gadget');
  const linksEl = document.getElementById('panel-links');

  if (homeEl) homeEl.innerHTML = renderHome();
  if (profileEl) profileEl.innerHTML = renderProfile();
  if (gadgetEl) gadgetEl.innerHTML = renderGadgets();
  if (linksEl) linksEl.innerHTML = renderLinks();
}
