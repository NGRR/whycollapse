export const markup = `  <div class="protea-shell">
    <aside aria-label="Navegación principal" class="section-rail uk-visible@m"><div aria-hidden="true" class="rail-stem"><i></i></div>
<div class="v41-rail-group has-children" data-rail-group="observatorio"><a class="rail-item" href="#observatorio"><span>01</span><small>Protea</small></a><nav class="v41-rail-tabs" aria-label="Subsecciones de Protea"><a href="#colapso" class="v41-rail-tab" style="--tab-index:0">Qué es Protea</a><a href="#equipo" class="v41-rail-tab" style="--tab-index:1">Conoce al equipo</a></nav></div>
<div class="v41-rail-group has-children" data-rail-group="becoming-adaptive"><a class="rail-item" href="#becoming-adaptive"><span>02</span><small>Qué hacemos</small></a><nav class="v41-rail-tabs" aria-label="Subsecciones de Qué hacemos"><a href="#comprender" class="v41-rail-tab" style="--tab-index:0">Comprender</a><a href="#entrenar" class="v41-rail-tab" style="--tab-index:1">Entrenar</a><a href="#experimentar" class="v41-rail-tab" style="--tab-index:2">Experimentar</a><a href="#sostener" class="v41-rail-tab" style="--tab-index:3">Sostener</a></nav></div>
<div class="v41-rail-group has-children" data-rail-group="iao"><a class="rail-item" href="#iao"><span>03</span><small>IAO</small></a><nav class="v41-rail-tabs" aria-label="Subsecciones de IAO"><a href="#atributos-iao" class="v41-rail-tab" style="--tab-index:0">5 atributos</a><a href="#metodo-iao" class="v41-rail-tab" style="--tab-index:1">Cómo se aplica</a></nav></div>
<div class="v41-rail-group has-children" data-rail-group="conferencias"><a class="rail-item" href="#conferencias"><span>04</span><small>Conferencias</small></a><nav class="v41-rail-tabs" aria-label="Subsecciones de Conferencias"><a href="#otras-conferencias" class="v41-rail-tab" style="--tab-index:0">Otras conferencias</a><a href="#formatos-conferencias" class="v41-rail-tab" style="--tab-index:1">Formatos</a><a href="#referencias-conferencias" class="v41-rail-tab" style="--tab-index:2">Referencias</a></nav></div>
<div class="v41-rail-group" data-rail-group="actualidad"><a class="rail-item" href="#actualidad"><span>05</span><small>Actualidad</small></a></div>
<div class="v41-rail-group" data-rail-group="experiencia"><a class="rail-item" href="#experiencia"><span>06</span><small>Experiencia</small></a></div>
<div class="v41-rail-group" data-rail-group="contacto-final"><a class="rail-item" href="#contacto-final"><span>07</span><small>Conversemos</small></a></div>
</aside>
    <main class="protea-main">
      <header class="site-nav v4-mobile-header"><a class="brand" href="#observatorio" aria-label="Protea inicio"><span class="brand-mark">protea</span><span class="brand-claim">BECOMING ADAPTIVE</span></a><button aria-label="Abrir navegación" aria-controls="mobile-menu" class="mobile-menu-button" type="button" aria-expanded="false"><span></span><span></span></button></header>
      <div aria-hidden="true" class="living-stem"><span></span></div>
      <!-- HERO protegido: misma estructura y motor canvas de la consolidada. -->
      <section class="story-section hero-section uk-section uk-flex uk-flex-middle" id="observatorio">
        <canvas aria-hidden="true" class="hero-canvas" id="protea-canvas"></canvas>
        <div aria-hidden="true" class="canvas-injection-note"></div>
        <div class="uk-container uk-container-large uk-position-relative">
          <div class="uk-grid-large uk-grid uk-flex-middle">
            <div class="uk-width-2-5@m hero-copy-panel">
              <p class="eyebrow">Adaptive Intelligence Agents</p>
              <h1 class="hero-title"><span>Somos agentes</span><span>habilitadores de</span><em>inteligencia<br/>adaptativa</em></h1>
              <p class="hero-copy">Ayudamos a las organizaciones a entender qué les impide adaptarse y a desarrollar capacidades para decidir y actuar en entornos complejos.</p>
              <div class="uk-margin-medium-top"><a class="uk-button uk-button-primary protea-button-primary" href="#becoming-adaptive">Descubre cómo trabajamos</a></div>
            </div>
            <div aria-hidden="true" class="uk-width-3-5@m hero-canvas-space"></div>
          </div>
        </div>
        <div class="hero-transition-quote hero-transition-quote_right">Adaptarse es reconocer el cambio y convertirlo en decisiones.</div>
      </section>
      <div class="protea-viva-background" aria-hidden="true"><canvas id="protea-viva-canvas"></canvas></div>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="colapso">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>01</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">01 · Protea</p></header><slot name="colapso"></slot>
<div id="equipo" class="reserve "><div class="v3-stage-copy"><h3>Conoce al equipo</h3></div><slot name="equipo"></slot></div>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="becoming-adaptive">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>02</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">02 · Qué hacemos</p></header><slot name="becoming-adaptive"></slot>
<div id="comprender" class="reserve v3-stage"><div class="v3-stage-copy"><h3>Comprender</h3></div><slot name="comprender"></slot></div>
<div id="entrenar" class="reserve v3-stage"><div class="v3-stage-copy"><h3>Entrenar</h3></div><slot name="entrenar"></slot></div>
<div id="experimentar" class="reserve v3-stage"><div class="v3-stage-copy"><h3>Experimentar</h3></div><slot name="experimentar"></slot></div>
<div id="sostener" class="reserve v3-stage"><div class="v3-stage-copy"><h3>Sostener</h3></div><slot name="sostener"></slot></div>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="iao">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>03</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">03 · IAO</p></header><slot name="iao"></slot>
<div id="atributos-iao" class="reserve "><div class="v3-stage-copy"><h3>5 atributos</h3></div><slot name="atributos-iao"></slot></div>
<div id="metodo-iao" class="reserve "><div class="v3-stage-copy"><h3>Cómo se aplica</h3></div><slot name="metodo-iao"></slot></div>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="conferencias">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>04</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">04 · Conferencias</p></header><slot name="conferencias"></slot>
<div id="otras-conferencias" class="reserve "><div class="v3-stage-copy"><h3>Otras conferencias</h3></div><slot name="otras-conferencias"></slot></div>
<div id="formatos-conferencias" class="reserve "><div class="v3-stage-copy"><h3>Formatos</h3></div><slot name="formatos-conferencias"></slot></div>
<div id="referencias-conferencias" class="reserve "><div class="v3-stage-copy"><h3>Referencias</h3></div><slot name="referencias-conferencias"></slot></div>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="actualidad">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>05</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">05 · Actualidad</p></header><h2>Ideas, encuentros y aprendizajes</h2>
<p class="lead-copy">Un espacio para consultar y compartir lo que investigamos, discutimos y aprendemos trabajando con organizaciones.</p>
<div class="v4-info-grid v41-current-categories"></div>
<a class="uk-button uk-button-primary protea-button-primary" href="/blog">Ver todos los artículos</a>
<slot name="actualidad"></slot>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v4-section" id="experiencia">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>06</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
<header class="v3-section-head"><p class="section-kicker">06 · Experiencia</p></header><slot name="experiencia"></slot>
</div></div></div></section>
            <section class="story-section uk-section uk-section-large consolidation-section v3-body-section v3-contact" id="contacto-final">
        <div class="uk-container uk-container-large"><div class="consolidation-grid">
          <div class="v3-quarter-marker" aria-hidden="true"><span>07</span><i></i><small>PERCEIVE / ADAPT</small></div>
          <div class="consolidation-content v3-content">
              <div class="v3-contact-card contact-anchor">
                <p class="section-kicker">Contacto Protea</p>
                <h2>¿En qué desafío necesitas avanzar?</h2>
                <p class="lead-copy">Descríbenos brevemente el contexto y veremos cómo podemos ayudarte.</p><slot name="contacto-final"></slot></div>
</div></div></div></section>
<footer class="consolidation-footer"></footer>    </main>
  </div>
  <div class="mobile-offcanvas uk-offcanvas uk-offcanvas-flip uk-offcanvas-overlay" id="mobile-menu" hidden><div class="uk-offcanvas-bar">
    <button class="uk-offcanvas-close" type="button" aria-label="Cerrar menú"><svg width="14" height="14"><path stroke="currentColor" d="M1 1l12 12M13 1L1 13"/></svg></button><a class="brand" href="#observatorio"><span class="brand-mark">protea</span><span class="brand-claim">BECOMING ADAPTIVE</span></a>
    <nav aria-label="Navegación móvil"><ul class="mobile-menu-list">
<li class="v41-mobile-group"><div class="v41-mobile-row"><a href="#observatorio">Protea</a><button type="button" class="v41-mobile-toggle" aria-label="Desplegar subsecciones de Protea" aria-expanded="false" aria-controls="v41-mobile-observatorio"><span aria-hidden="true">+</span></button></div><ul id="v41-mobile-observatorio" class="v41-mobile-sub" hidden><li><a href="#colapso">Qué es Protea</a></li><li><a href="#equipo">Conoce al equipo</a></li></ul></li>
<li class="v41-mobile-group"><div class="v41-mobile-row"><a href="#becoming-adaptive">Qué hacemos</a><button type="button" class="v41-mobile-toggle" aria-label="Desplegar subsecciones de Qué hacemos" aria-expanded="false" aria-controls="v41-mobile-becoming-adaptive"><span aria-hidden="true">+</span></button></div><ul id="v41-mobile-becoming-adaptive" class="v41-mobile-sub" hidden><li><a href="#comprender">Comprender</a></li><li><a href="#entrenar">Entrenar</a></li><li><a href="#experimentar">Experimentar</a></li><li><a href="#sostener">Sostener</a></li></ul></li>
<li class="v41-mobile-group"><div class="v41-mobile-row"><a href="#iao">IAO</a><button type="button" class="v41-mobile-toggle" aria-label="Desplegar subsecciones de IAO" aria-expanded="false" aria-controls="v41-mobile-iao"><span aria-hidden="true">+</span></button></div><ul id="v41-mobile-iao" class="v41-mobile-sub" hidden><li><a href="#atributos-iao">5 atributos</a></li><li><a href="#metodo-iao">Cómo se aplica</a></li></ul></li>
<li class="v41-mobile-group"><div class="v41-mobile-row"><a href="#conferencias">Conferencias</a><button type="button" class="v41-mobile-toggle" aria-label="Desplegar subsecciones de Conferencias" aria-expanded="false" aria-controls="v41-mobile-conferencias"><span aria-hidden="true">+</span></button></div><ul id="v41-mobile-conferencias" class="v41-mobile-sub" hidden><li><a href="#otras-conferencias">Otras conferencias</a></li><li><a href="#formatos-conferencias">Formatos</a></li><li><a href="#referencias-conferencias">Referencias</a></li></ul></li>
<li class="v41-mobile-leaf"><a href="#actualidad">Actualidad</a></li>
<li class="v41-mobile-leaf"><a href="#experiencia">Experiencia</a></li>
<li class="v41-mobile-leaf"><a href="#contacto-final">Conversemos</a></li>
</ul></nav>
  </div></div>
`;
export const config = {
      version:17, seed:2772206847, maxDpr:1.5,
      centerXDesktop:.235, centerXMobile:.72, centerYDesktop:.50, centerYMobile:.46,
      heightDesktop:.96, heightMobile:.84, scrollSmoothing:.065, pointerSmoothing:.045,
      strandIdleTurnsPerMinute:.11, strandScrollTurns:.46, orbitalTurnsPerMinute:.42,
      strandCountDesktop:38, strandCountMobile:32, strandStepsDesktop:64, strandStepsMobile:64,
      initialRootStage:.02,
      growthLayers:[
        {path:"assets/img/protea-viva/stage-03-bud.webp",start:.16,peak:.30,end:.475,opacity:.10,scale:1,yOffset:0,drift:1.5,kind:"bud"},
        {path:"assets/img/protea-viva/stage-05-petals.webp",start:.31,peak:.48,end:.66,opacity:.11,scale:1,yOffset:0,drift:1.5,kind:"petals"},
        {path:"assets/img/protea-viva/stage-07-bloom.webp",start:.49,peak:.66,end:.85,opacity:.12,scale:1,yOffset:0,drift:1.5,kind:"bloom"}
      ],
      finalTexturePath:"assets/img/protea-viva/final-frame.webp", finalTextureStart:.535, finalTextureFull:1,
      finalTextureScale:1.095, finalTextureYOffset:-.035, finalTextureBreathing:.015,
      finalBaseAlpha:.11, finalFrontAlpha:.70, finalBackLowerAlpha:.30, finalBackMiddleAlpha:0,
      finalBackUpperAlpha:0, accentStrandAlpha:.47, accentOrbitalAlpha:1.04,
      showGrowthLayers:true, showRoots:false, showStrands:true, showPetals:true, showPod:true,
      showClusters:true, showOrbits:true, showFinalTexture:true,
      rootAlpha:0, orbitBackAlpha:.53, strandBackAlpha:.62, petalBackAlpha:1.03,
      podAlpha:.37, clusterAlpha:.93, strandFrontBaseAlpha:.42, petalFrontBaseAlpha:.19, orbitFrontBaseAlpha:.18
    };
