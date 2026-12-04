import {
  AGE_BANDS,
  CREW,
  DEFAULT_AGE_BAND,
  DEFAULT_CREW_ID,
  getCrewAdvice,
  routeQuestion,
} from './crew-core.mjs';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function shell(context, panelId) {
  const parent = context === 'parent';
  return `
    <div class="crew-shell">
      <div class="crew-intro">
        <div>
          <span class="crew-kicker">${parent ? 'A calm next step' : 'For the grown-ups · New'}</span>
          <h2>${parent ? 'Ask the Nautilus Crew.' : 'Meet the Nautilus Crew.'}</h2>
          <p>${parent
            ? 'Turn a family question into one conversation and one small thing to try away from the screen.'
            : 'Five thoughtful guides help turn a family question into a calm conversation and one small thing to try offline.'}</p>
          <p class="crew-trust">Written guidance · No account · No tracking · Nothing is saved</p>
        </div>
        <form class="crew-router" data-crew-form>
          <label for="crew-question-${panelId}">What are you wondering about?</label>
          <div class="crew-question-row">
            <input id="crew-question-${panelId}" data-crew-question type="text" maxlength="180" autocomplete="off" placeholder="Try: homework feels like a battle" />
            <button type="submit">Find a guide <span aria-hidden="true">↗</span></button>
          </div>
          <small>Keep it general—avoid names, schools, health details, or anything identifying. Matching happens only on this page.</small>
          <p class="crew-route-status" data-crew-status role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="crew-controls">
        <div class="crew-age" role="group" aria-label="Choose an age band">
          <span>Shape the guidance for</span>
          ${Object.entries(AGE_BANDS).map(([id, label]) => `<button type="button" data-crew-age="${id}" aria-pressed="${id === DEFAULT_AGE_BAND}">${label}</button>`).join('')}
        </div>
        <div class="crew-roster" role="tablist" aria-label="Nautilus Crew guides">
          ${CREW.map((member, index) => `
            <button type="button" class="crew-card" role="tab" data-crew-id="${member.id}" aria-selected="${member.id === DEFAULT_CREW_ID}" aria-controls="${panelId}" tabindex="${index === 0 ? '0' : '-1'}">
              <span class="crew-mark" aria-hidden="true">${member.mark}</span>
              <strong>${member.name}</strong>
              <small>${member.remit}</small>
            </button>`).join('')}
        </div>
      </div>
      <article class="crew-panel" id="${panelId}" role="tabpanel" tabindex="0" data-crew-panel></article>
    </div>`;
}

function panel(advice) {
  return `
    <div class="crew-panel-head">
      <div class="crew-panel-mark" aria-hidden="true">${escapeHtml(advice.mark)}</div>
      <div>
        <span>${escapeHtml(advice.ageLabel)} · ${escapeHtml(advice.remit)}</span>
        <h3>${escapeHtml(advice.name)}</h3>
      </div>
    </div>
    <blockquote>“${escapeHtml(advice.question)}”</blockquote>
    <div class="crew-panel-grid">
      <section><span>What may be happening</span><p>${escapeHtml(advice.happening)}</p></section>
      <section><span>Try today</span><p>${escapeHtml(advice.tryToday)}</p></section>
      <section><span>Ask your child</span><p>${escapeHtml(advice.ask)}</p></section>
      <section><span>Notice next</span><p>${escapeHtml(advice.notice)}</p></section>
    </div>
    <div class="crew-reach"><strong>When to reach out</strong><p>${escapeHtml(advice.reachOut)}</p></div>
    <p class="crew-disclaimer">Everyday learning and family guidance only—not medical, mental-health, legal, or emergency advice. <a href="/guide#safety">Read the safety notes.</a></p>`;
}

function mountCrew(root, index) {
  const panelId = `nautilus-crew-panel-${index + 1}`;
  root.innerHTML = shell(root.dataset.crewContext || 'home', panelId);
  let activeCrew = DEFAULT_CREW_ID;
  let activeAge = DEFAULT_AGE_BAND;

  const panelRoot = root.querySelector('[data-crew-panel]');
  const status = root.querySelector('[data-crew-status]');
  const crewButtons = [...root.querySelectorAll('[data-crew-id]')];
  const ageButtons = [...root.querySelectorAll('[data-crew-age]')];

  const render = () => {
    panelRoot.innerHTML = panel(getCrewAdvice(activeCrew, activeAge));
    crewButtons.forEach(button => {
      const selected = button.dataset.crewId === activeCrew;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    ageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.crewAge === activeAge)));
  };

  crewButtons.forEach((button, buttonIndex) => {
    button.addEventListener('click', () => {
      activeCrew = button.dataset.crewId;
      status.textContent = '';
      render();
    });
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = buttonIndex;
      if (event.key === 'ArrowLeft') next = (buttonIndex - 1 + crewButtons.length) % crewButtons.length;
      if (event.key === 'ArrowRight') next = (buttonIndex + 1) % crewButtons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = crewButtons.length - 1;
      crewButtons[next].focus();
      crewButtons[next].click();
    });
  });

  ageButtons.forEach(button => button.addEventListener('click', () => {
    activeAge = button.dataset.crewAge;
    render();
  }));

  root.querySelector('[data-crew-form]').addEventListener('submit', event => {
    event.preventDefault();
    const result = routeQuestion(root.querySelector('[data-crew-question]').value);
    if (!result) {
      status.textContent = 'Add a short, general question—or choose a guide below.';
      return;
    }
    activeCrew = result.id;
    render();
    status.textContent = result.matched
      ? `A helpful starting point: ${result.name}. Selected locally on this page.`
      : `Start with ${result.name}, then choose another guide if it fits better.`;
    panelRoot.focus({preventScroll: true});
  });

  render();
}

document.querySelectorAll('[data-nautilus-crew]').forEach(mountCrew);
