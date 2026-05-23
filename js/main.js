const state = {
    molecule: MOLECULES[0],
    query: "",
    category: "All",
    element: "All",
    difficulty: "all",
    sort: "name",
    view: "overview",
    mode: "ball-stick",
    labels: false,
    grid: true,
    axes: false,
    autoRotate: true,
    quiz: null,
    completedTools: new Set(JSON.parse(localStorage.getItem("cc-completed-tools") || "[]")),
    learned: new Set(JSON.parse(localStorage.getItem("cc-learned") || "[]")),
    favorites: new Set(JSON.parse(localStorage.getItem("cc-favorites") || "[]"))
};

let scene;
let camera;
let renderer;
let controls;
let moleculeGroup;
let gridHelper;
let axesHelper;
let raycaster;
let pointer;
let atomMeshes = [];
let labelLayer;
let particleField;

const $ = (id) => document.getElementById(id);

function init() {
    buildStaticControls();
    bindEvents();
    initThree();
    selectMolecule(state.molecule.id);
    renderAll();
    animate();
}

function buildStaticControls() {
    const categories = ["All", ...new Set(MOLECULES.map((m) => m.category))];
    $("categoryTabs").innerHTML = categories.map((category) =>
        `<button data-category="${category}">${category}</button>`
    ).join("");

    const elements = ["All", ...new Set(MOLECULES.flatMap((m) => m.atoms.map((a) => a[0])))];
    $("elementStrip").innerHTML = elements.map((symbol) =>
        `<button data-element="${symbol}" title="${symbol === "All" ? "All elements" : ELEMENTS[symbol].name}">${symbol}</button>`
    ).join("");
}

function bindEvents() {
    $("globalSearch").addEventListener("input", (event) => {
        state.query = event.target.value.trim().toLowerCase();
        renderLibrary();
    });

    window.addEventListener("keydown", (event) => {
        if (event.key === "/" && document.activeElement !== $("globalSearch")) {
            event.preventDefault();
            $("globalSearch").focus();
        }
    });

    $("categoryTabs").addEventListener("click", (event) => {
        const button = event.target.closest("[data-category]");
        if (!button) return;
        state.category = button.dataset.category;
        renderLibrary();
    });

    $("elementStrip").addEventListener("click", (event) => {
        const button = event.target.closest("[data-element]");
        if (!button) return;
        state.element = button.dataset.element;
        renderLibrary();
    });

    $("sortSelect").addEventListener("change", (event) => {
        state.sort = event.target.value;
        renderLibrary();
    });

    $("difficultySelect").addEventListener("change", (event) => {
        state.difficulty = event.target.value;
        renderLibrary();
    });

    document.querySelectorAll(".dock-tab").forEach((button) => {
        button.addEventListener("click", () => {
            state.view = button.dataset.view;
            markTool("Learning dock");
            renderWorkspace();
            renderDock();
        });
    });

    document.querySelectorAll("[data-mode]").forEach((button) => {
        button.addEventListener("click", () => {
            state.mode = button.dataset.mode;
            markTool(button.textContent.trim() + " mode");
            loadMolecule();
            renderModeButtons();
        });
    });

    $("autoRotateBtn").addEventListener("click", () => {
        state.autoRotate = !state.autoRotate;
        markTool("Auto-rotate");
        renderStageButtons();
    });
    $("labelsBtn").addEventListener("click", () => {
        state.labels = !state.labels;
        markTool("Atom labels");
        renderStageButtons();
        renderAtomLabels();
    });
    $("gridBtn").addEventListener("click", () => {
        state.grid = !state.grid;
        markTool("Grid overlay");
        renderHelpers();
        renderStageButtons();
    });
    $("axesBtn").addEventListener("click", () => {
        state.axes = !state.axes;
        markTool("XYZ axes");
        renderHelpers();
        renderStageButtons();
    });
    $("resetBtn").addEventListener("click", resetView);
    $("shotBtn").addEventListener("click", takeScreenshot);
    $("fullBtn").addEventListener("click", toggleFullscreen);
    $("spinSpeed").addEventListener("input", () => markTool("Spin speed control"));
    $("favoriteBtn").addEventListener("click", toggleFavorite);
    $("markLearnedBtn").addEventListener("click", markLearned);
    $("flashcardBtn").addEventListener("click", showFlashcard);
    $("passportBtn").addEventListener("click", showPassport);
    $("exportBtn").addEventListener("click", exportStudyPack);
    $("randomBtn").addEventListener("click", randomMolecule);
    $("startQuizBtn").addEventListener("click", () => {
        state.view = "quiz";
        newQuiz();
        renderWorkspace();
        renderDock();
    });
    $("themeBtn").addEventListener("click", toggleTheme);
    $("presentationBtn").addEventListener("click", togglePresentation);
    $("teacherBtn").addEventListener("click", () => {
        showTeacherModal();
        markTool("Teacher impress mode");
    });
    $("focusStageBtn").addEventListener("click", () => $("canvasWrap").scrollIntoView({ behavior: "smooth", block: "center" }));
    $("modalClose").addEventListener("click", closeModal);
    $("modal").addEventListener("click", (event) => {
        if (event.target.id === "modal") closeModal();
    });
}

function filteredMolecules() {
    let list = MOLECULES.filter((molecule) => {
        const text = [
            molecule.name,
            molecule.formula,
            molecule.category,
            molecule.type,
            molecule.uses,
            molecule.realWorld,
            molecule.summary,
            molecule.facts.join(" ")
        ].join(" ").toLowerCase();
        const matchesQuery = !state.query || text.includes(state.query);
        const matchesCategory = state.category === "All" || molecule.category === state.category;
        const matchesElement = state.element === "All" || molecule.atoms.some((atom) => atom[0] === state.element);
        const matchesDifficulty = state.difficulty === "all" || molecule.level === state.difficulty;
        return matchesQuery && matchesCategory && matchesElement && matchesDifficulty;
    });

    list.sort((a, b) => {
        if (state.sort === "mass") return a.molarMass - b.molarMass;
        if (state.sort === "atoms") return a.atoms.length - b.atoms.length;
        if (state.sort === "category") return a.category.localeCompare(b.category);
        return a.name.localeCompare(b.name);
    });
    return list;
}

function renderAll() {
    renderLibrary();
    renderHeader();
    renderInspector();
    renderWorkspace();
    renderTeacherBoard();
    renderDock();
    renderModeButtons();
    renderStageButtons();
    renderProgress();
}

function renderLibrary() {
    const list = filteredMolecules();
    $("libraryCount").textContent = `${list.length} model${list.length === 1 ? "" : "s"}`;
    document.querySelectorAll("[data-category]").forEach((button) => button.classList.toggle("active", button.dataset.category === state.category));
    document.querySelectorAll("[data-element]").forEach((button) => button.classList.toggle("active", button.dataset.element === state.element));

    if (!list.length) {
        $("moleculeList").innerHTML = `<div class="info-card"><h3>No molecules found</h3><p>Clear a filter or search for formula, use, element, or a science fact.</p></div>`;
        return;
    }

    $("moleculeList").innerHTML = list.map((molecule) => {
        const first = molecule.atoms[0][0];
        const color = ELEMENTS[first].ui;
        const active = molecule.id === state.molecule.id ? "active" : "";
        const favorite = state.favorites.has(molecule.id) ? "★" : "";
        return `
            <button class="molecule-card ${active}" data-id="${molecule.id}">
                <span class="orb" style="background:${color}; color:${first === "H" ? "#0d1726" : "#061018"}">${first}</span>
                <span>
                    <strong>${molecule.name} ${favorite}</strong>
                    <small>${molecule.displayFormula} · ${molecule.type}</small>
                </span>
                <span class="difficulty">${molecule.level}</span>
            </button>`;
    }).join("");

    document.querySelectorAll(".molecule-card").forEach((card) => {
        card.addEventListener("click", () => selectMolecule(card.dataset.id));
    });
}

function renderHeader() {
    const molecule = state.molecule;
    $("selectedCategory").textContent = molecule.category;
    $("moleculeName").textContent = molecule.name;
    $("moleculeSubtitle").textContent = `${molecule.displayFormula} / ${molecule.type} / ${molecule.level}`;
}

function renderInspector() {
    const molecule = state.molecule;
    $("inspectorTitle").textContent = molecule.name;
    $("formulaMetric").textContent = molecule.displayFormula;
    $("massMetric").textContent = `${molecule.molarMass} g/mol`;
    $("angleMetric").textContent = molecule.bondAngle;
    $("polarityMetric").textContent = molecule.polarity;
    $("favoriteBtn").textContent = state.favorites.has(molecule.id) ? "★" : "☆";

    const counts = atomCounts(molecule);
    $("compositionPanel").innerHTML = Object.entries(counts).map(([symbol, count]) =>
        `<button class="element-pill" data-element-filter="${symbol}"><span class="dot" style="background:${ELEMENTS[symbol].ui}"></span>${count} × ${ELEMENTS[symbol].name}</button>`
    ).join("");
    document.querySelectorAll("[data-element-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            state.element = button.dataset.elementFilter;
            markTool("Composition chips");
            renderLibrary();
        });
    });

    $("factList").innerHTML = molecule.facts.map((fact) => `<li>${fact}</li>`).join("");
}

function renderWorkspace() {
    const molecule = state.molecule;
    if (state.view === "overview") renderOverview(molecule);
    if (state.view === "learn") renderLearn(molecule);
    if (state.view === "compare") renderCompare(molecule);
    if (state.view === "lab") renderLab(molecule);
    if (state.view === "periodic") renderPeriodic(molecule);
    if (state.view === "quiz") renderQuiz();
    if (state.view === "notes") renderNotes();
    if (state.view === "features") renderFeatures();
}

function renderOverview(molecule) {
    $("workspace").innerHTML = `
        <div class="workspace-grid">
            <article class="info-card">
                <p class="eyebrow">Structure Summary</p>
                <h3>${molecule.type}</h3>
                <p>${molecule.summary}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Real World</p>
                <h3>Where You See It</h3>
                <p>${molecule.realWorld}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Lab Safety</p>
                <h3>Responsible Use</h3>
                <p>${molecule.safety}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Uses</p>
                <h3>Applications</h3>
                <p>${molecule.uses}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Teacher Question</p>
                <h3>Ask The Class</h3>
                <p>${teacherQuestion(molecule)}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Common Mistake</p>
                <h3>Misconception Fix</h3>
                <p>${molecule.misconceptions[0]}</p>
            </article>
            <article class="info-card" style="grid-column:1 / -1">
                <p class="eyebrow">Molecule Intelligence Radar</p>
                <div class="radar-wrap">
                    ${radarSvg(propertyScores(molecule))}
                    <div class="stat-list">
                        ${Object.entries(propertyScores(molecule)).map(([label, value]) => `
                            <div class="stat-row"><span>${label}</span><div class="bar"><span style="width:${value}%"></span></div><b>${value}</b></div>
                        `).join("")}
                    </div>
                </div>
            </article>
        </div>`;
    markTool("Structure summary");
}

function renderLearn(molecule) {
    const rows = molecule.misconceptions.map((item) => `<li>${item}</li>`).join("");
    $("workspace").innerHTML = `
        <div class="workspace-grid">
            <article class="info-card">
                <p class="eyebrow">Explain Like A Teacher</p>
                <h3>${molecule.name}</h3>
                <p>${molecule.summary}</p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Key Numbers</p>
                <h3>${molecule.displayFormula}</h3>
                <p>Molar mass: <b>${molecule.molarMass} g/mol</b><br>Bond angle: <b>${molecule.bondAngle}</b><br>Polarity: <b>${molecule.polarity}</b></p>
            </article>
            <article class="info-card">
                <p class="eyebrow">Misconceptions</p>
                <h3>Correct These</h3>
                <ul>${rows}</ul>
            </article>
        </div>`;
    markTool("Misconception fixes");
}

function renderCompare(molecule) {
    const options = MOLECULES.filter((m) => m.id !== molecule.id);
    const otherId = localStorage.getItem("cc-compare") || options[0].id;
    const other = MOLECULES.find((m) => m.id === otherId) || options[0];
    $("workspace").innerHTML = `
        <div class="compare-grid">
            ${compareCard(molecule, "Current")}
            <article class="info-card">
                <p class="eyebrow">Compare With</p>
                <select id="compareSelect">${options.map((m) => `<option value="${m.id}" ${m.id === other.id ? "selected" : ""}>${m.name}</option>`).join("")}</select>
                ${compareCard(other, "Target")}
            </article>
        </div>
        <article class="info-card" style="margin-top:14px">
            <p class="eyebrow">Similarity Hint</p>
            <h3>${similarityHint(molecule, other)}</h3>
            <p>Shared elements: ${sharedElements(molecule, other).join(", ") || "none"}. Mass difference: ${Math.abs(molecule.molarMass - other.molarMass).toFixed(2)} g/mol.</p>
        </article>`;
    $("compareSelect").addEventListener("change", (event) => {
        localStorage.setItem("cc-compare", event.target.value);
        renderCompare(state.molecule);
    });
    markTool("Compare molecules");
}

function compareCard(molecule, label) {
    return `
        <article class="info-card">
            <p class="eyebrow">${label}</p>
            <h3>${molecule.name}</h3>
            <p>${molecule.displayFormula}<br>${molecule.type}<br>${molecule.molarMass} g/mol<br>${molecule.polarity}</p>
        </article>`;
}

function renderLab(molecule) {
    $("workspace").innerHTML = `
        <div class="lab-grid">
            <article class="info-card">
                <p class="eyebrow">Virtual Micro Lab</p>
                <h3>Test ${molecule.name}</h3>
                <p>Choose a condition to predict what a teacher may ask in a viva or classroom demonstration.</p>
                <div class="reagent-grid">
                    ${REAGENTS.map((reagent) => `
                        <button class="reagent-btn" data-reagent="${reagent.id}">
                            <strong>${reagent.name}</strong>
                            <span>${reagent.hint}</span>
                        </button>`).join("")}
                </div>
            </article>
            <article class="reaction-output" id="reactionOutput">
                <div class="beaker"></div>
                <h3>Pick a condition</h3>
                <p>The result will explain observation, chemistry idea, and teacher talking point.</p>
            </article>
        </div>`;
    document.querySelectorAll("[data-reagent]").forEach((button) => {
        button.addEventListener("click", () => showReaction(button.dataset.reagent));
    });
    markTool("Virtual micro lab");
}

function showReaction(reagentId) {
    const result = reactionFor(state.molecule, reagentId);
    $("reactionOutput").innerHTML = `
        <div class="beaker"></div>
        <p class="eyebrow">${result.tag}</p>
        <h3>${result.title}</h3>
        <p>${result.body}</p>
        <p><b>Teacher line:</b> ${result.teacher}</p>`;
    markTool("Reaction simulator");
}

function renderPeriodic(molecule) {
    const counts = atomCounts(molecule);
    const moleculeElements = Object.keys(counts);
    const allElements = Object.keys(ELEMENTS);
    $("workspace").innerHTML = `
        <article class="info-card" style="margin-bottom:14px">
            <p class="eyebrow">Element Explorer</p>
            <h3>${molecule.name} uses ${moleculeElements.map((symbol) => ELEMENTS[symbol].name).join(", ")}</h3>
            <p>Use this like a mini periodic table connected to the 3D model. Bright cards are present in the selected molecule.</p>
        </article>
        <div class="periodic-grid">
            ${allElements.map((symbol) => {
                const element = ELEMENTS[symbol];
                const active = moleculeElements.includes(symbol);
                return `
                    <article class="element-card" style="${active ? `border-color:${element.ui}; box-shadow:0 0 24px ${element.ui}33` : ""}">
                        <strong style="color:${element.ui}">${symbol}</strong>
                        <span>${element.name}</span>
                        <small>Mass ${element.mass} u</small>
                        <small>Valence ${element.valence}</small>
                        <small>${element.family}</small>
                        ${active ? `<small>${counts[symbol]} atom${counts[symbol] > 1 ? "s" : ""} in ${molecule.displayFormula}</small>` : ""}
                    </article>`;
            }).join("")}
        </div>`;
    markTool("Periodic element explorer");
}

function renderQuiz() {
    if (!state.quiz) newQuiz();
    const quiz = state.quiz;
    $("workspace").innerHTML = `
        <article class="quiz-card">
            <p class="eyebrow">Quick Quiz</p>
            <h3>${quiz.question}</h3>
            <div class="quiz-options">
                ${quiz.options.map((option) => `<button data-answer="${option}">${option}</button>`).join("")}
            </div>
            <p id="quizFeedback" style="margin-top:12px"></p>
            <button class="primary-btn" id="nextQuizBtn" style="margin-top:12px">Next Question</button>
        </article>`;
    document.querySelectorAll("[data-answer]").forEach((button) => {
        button.addEventListener("click", () => answerQuiz(button));
    });
    $("nextQuizBtn").addEventListener("click", () => {
        newQuiz();
        renderQuiz();
    });
}

function newQuiz() {
    const molecule = state.molecule;
    const templates = [
        {
            question: `What is the formula of ${molecule.name}?`,
            answer: molecule.displayFormula,
            options: shuffle([molecule.displayFormula, ...pickOthers("displayFormula", molecule.id, 3)])
        },
        {
            question: `What best describes ${molecule.name}?`,
            answer: molecule.type,
            options: shuffle([molecule.type, ...pickOthers("type", molecule.id, 3)])
        },
        {
            question: `What is one real-world use of ${molecule.name}?`,
            answer: molecule.uses.split(",")[0],
            options: shuffle([molecule.uses.split(",")[0], ...pickOthers("uses", molecule.id, 3).map((x) => x.split(",")[0])])
        }
    ];
    state.quiz = templates[Math.floor(Math.random() * templates.length)];
    markTool("Quick quiz");
}

function answerQuiz(button) {
    const correct = button.dataset.answer === state.quiz.answer;
    document.querySelectorAll("[data-answer]").forEach((item) => {
        item.disabled = true;
        if (item.dataset.answer === state.quiz.answer) item.classList.add("correct");
    });
    if (!correct) button.classList.add("wrong");
    $("quizFeedback").textContent = correct ? "Correct. Nice chemistry reasoning." : `Not quite. Correct answer: ${state.quiz.answer}`;
    markTool(correct ? "Quiz score" : "Formula quiz");
}

function renderNotes() {
    const key = noteKey();
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    $("workspace").innerHTML = `
        <div class="compare-grid">
            <article class="info-card">
                <p class="eyebrow">Notebook</p>
                <h3>${state.molecule.name} Study Notes</h3>
                <textarea id="noteInput" placeholder="Write observations, formulas, teacher questions, experiment ideas..."></textarea>
                <div class="mini-actions">
                    <button id="saveNoteBtn">Save Note</button>
                    <button id="exportNotesBtn">Export Notes</button>
                    <button id="clearNotesBtn">Clear Notes</button>
                </div>
            </article>
            <article class="info-card">
                <p class="eyebrow">Saved Notes</p>
                <div id="savedNotes">${saved.length ? saved.map((note) => `<div class="note-card"><strong>${note.date}</strong><p>${escapeHtml(note.text)}</p></div>`).join("") : "<p>No notes yet.</p>"}</div>
            </article>
        </div>`;
    $("saveNoteBtn").addEventListener("click", saveNote);
    $("exportNotesBtn").addEventListener("click", exportNotes);
    $("clearNotesBtn").addEventListener("click", clearNotes);
    markTool("Notebook");
}

function renderFeatures() {
    $("workspace").innerHTML = `
        <div class="feature-grid">
            ${LEARNING_FEATURES.map(([title, desc]) => `
                <article class="feature-card ${state.completedTools.has(title) ? "done" : ""}">
                    <span>${state.completedTools.has(title) ? "Completed" : "Learning Feature"}</span>
                    <h3>${title}</h3>
                    <p>${desc}</p>
                </article>`).join("")}
        </div>`;
}

function renderTeacherBoard() {
    const molecule = state.molecule;
    $("teacherBoard").innerHTML = `
        <div class="teacher-item"><strong>Demo line</strong><span>${molecule.name}: ${molecule.summary}</span></div>
        <div class="teacher-item"><strong>Class question</strong><span>${teacherQuestion(molecule)}</span></div>
        <div class="teacher-item"><strong>Wow moment</strong><span>${molecule.facts[0]}</span></div>
    `;
}

function renderDock() {
    document.querySelectorAll(".dock-tab").forEach((button) => button.classList.toggle("active", button.dataset.view === state.view));
}

function renderModeButtons() {
    document.querySelectorAll("[data-mode]").forEach((button) => button.classList.toggle("active", button.dataset.mode === state.mode));
}

function renderStageButtons() {
    $("autoRotateBtn").classList.toggle("active", state.autoRotate);
    $("labelsBtn").classList.toggle("active", state.labels);
    $("gridBtn").classList.toggle("active", state.grid);
    $("axesBtn").classList.toggle("active", state.axes);
}

function renderProgress() {
    const learned = state.learned.size;
    const toolCount = state.completedTools.size;
    const score = Math.min(100, Math.round(((learned / MOLECULES.length) * 50) + ((toolCount / LEARNING_FEATURES.length) * 50)));
    $("studyScore").textContent = `${score}%`;
    $("progressText").textContent = `${toolCount} tools completed · ${learned} learned`;
}

function selectMolecule(id) {
    const molecule = MOLECULES.find((item) => item.id === id);
    if (!molecule) return;
    state.molecule = molecule;
    loadMolecule();
    renderAll();
}

function atomCounts(molecule) {
    return molecule.atoms.reduce((acc, atom) => {
        acc[atom[0]] = (acc[atom[0]] || 0) + 1;
        return acc;
    }, {});
}

function initThree() {
    const container = $("canvas-container");
    scene = new THREE.Scene();
    scene.background = null;

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 4.5, 12);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4;
    controls.maxDistance = 30;

    scene.add(new THREE.AmbientLight(0xffffff, 0.68));
    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(8, 10, 6);
    key.castShadow = true;
    scene.add(key);
    const cyan = new THREE.PointLight(0x46e6ff, 1.2, 35);
    cyan.position.set(-7, 3, 7);
    scene.add(cyan);
    const violet = new THREE.PointLight(0xb78cff, 0.9, 30);
    violet.position.set(7, -2, -8);
    scene.add(violet);
    createParticleField();

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();
    labelLayer = document.createElement("div");
    labelLayer.className = "label-layer";
    container.appendChild(labelLayer);

    renderer.domElement.addEventListener("click", onCanvasClick);
    window.addEventListener("resize", resizeRenderer);
    renderHelpers();
}

function renderHelpers() {
    if (!scene) return;
    if (gridHelper) scene.remove(gridHelper);
    if (axesHelper) scene.remove(axesHelper);
    if (state.grid) {
        gridHelper = new THREE.GridHelper(18, 18, 0x46e6ff, 0x244154);
        gridHelper.position.y = -3;
        scene.add(gridHelper);
    }
    if (state.axes) {
        axesHelper = new THREE.AxesHelper(4);
        scene.add(axesHelper);
    }
}

function createParticleField() {
    if (particleField) scene.remove(particleField);
    const geometry = new THREE.BufferGeometry();
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
        color: 0x46e6ff,
        size: 0.035,
        transparent: true,
        opacity: 0.45
    });
    particleField = new THREE.Points(geometry, material);
    scene.add(particleField);
}

function loadMolecule() {
    if (!scene) return;
    if (moleculeGroup) scene.remove(moleculeGroup);
    atomMeshes = [];
    moleculeGroup = new THREE.Group();

    const molecule = state.molecule;
    molecule.atoms.forEach((atom, index) => {
        const [symbol, x, y, z, radius] = atom;
        const element = ELEMENTS[symbol];
        const scale = state.mode === "space-fill" ? 1.55 : state.mode === "wireframe" ? 0.56 : 1;
        const geometry = new THREE.SphereGeometry(radius * scale, 40, 40);
        const material = new THREE.MeshPhysicalMaterial({
            color: element.color,
            roughness: 0.24,
            metalness: symbol === "Fe" ? 0.38 : 0.08,
            clearcoat: 0.55,
            transparent: state.mode === "wireframe",
            opacity: state.mode === "wireframe" ? 0.5 : 1,
            wireframe: state.mode === "wireframe"
        });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(x, y, z);
        sphere.userData = { symbol, index };
        sphere.castShadow = true;
        atomMeshes.push(sphere);
        moleculeGroup.add(sphere);
    });

    if (state.mode !== "space-fill") {
        molecule.bonds.forEach((bond) => {
            const [from, to, order] = bond;
            const start = vectorFromAtom(molecule.atoms[from]);
            const end = vectorFromAtom(molecule.atoms[to]);
            const count = order === 2 ? 2 : 1;
            for (let i = 0; i < count; i += 1) {
                const offset = count === 1 ? 0 : (i === 0 ? -0.12 : 0.12);
                moleculeGroup.add(makeBond(start, end, offset, order));
            }
        });
    }

    const box = new THREE.Box3().setFromObject(moleculeGroup);
    const center = box.getCenter(new THREE.Vector3());
    moleculeGroup.position.sub(center);
    scene.add(moleculeGroup);
    renderAtomLabels();
}

function makeBond(start, end, offset, order) {
    const distance = start.distanceTo(end);
    const geometry = new THREE.CylinderGeometry(order === 1.5 ? 0.08 : 0.105, order === 1.5 ? 0.08 : 0.105, distance, 20);
    const material = new THREE.MeshStandardMaterial({
        color: order === 1.5 ? 0xb78cff : 0xa9bbcc,
        roughness: 0.35,
        metalness: 0.15,
        wireframe: state.mode === "wireframe"
    });
    const cylinder = new THREE.Mesh(geometry, material);
    const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    cylinder.position.copy(midpoint);
    cylinder.position.x += offset;
    cylinder.lookAt(end);
    cylinder.rotateX(Math.PI / 2);
    return cylinder;
}

function vectorFromAtom(atom) {
    return new THREE.Vector3(atom[1], atom[2], atom[3]);
}

function onCanvasClick(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(atomMeshes);
    if (!hits.length) return;
    const mesh = hits[0].object;
    const element = ELEMENTS[mesh.userData.symbol];
    $("atomReadout").innerHTML = `<strong>${element.name} (${mesh.userData.symbol})</strong><span>Atomic mass ${element.mass} u · Valence ${element.valence} · ${element.family}</span>`;
    markTool("Click atom inspector");
}

function renderAtomLabels() {
    if (!labelLayer || !camera || !moleculeGroup) return;
    labelLayer.innerHTML = "";
    if (!state.labels) return;
    atomMeshes.forEach((mesh) => {
        const pos = mesh.getWorldPosition(new THREE.Vector3()).project(camera);
        const x = (pos.x * 0.5 + 0.5) * $("canvas-container").clientWidth;
        const y = (-pos.y * 0.5 + 0.5) * $("canvas-container").clientHeight;
        const label = document.createElement("div");
        label.className = "atom-label";
        label.style.transform = `translate(${x}px, ${y}px)`;
        label.textContent = mesh.userData.symbol;
        labelLayer.appendChild(label);
    });
}

function animate() {
    requestAnimationFrame(animate);
    if (moleculeGroup && state.autoRotate) {
        const speed = Number($("spinSpeed").value) / 2400;
        moleculeGroup.rotation.y += speed;
        moleculeGroup.rotation.x += speed * 0.32;
    }
    if (particleField) particleField.rotation.y += 0.0008;
    controls.update();
    renderer.render(scene, camera);
    if (state.labels) renderAtomLabels();
}

function resizeRenderer() {
    const container = $("canvas-container");
    if (!container.clientWidth || !container.clientHeight) return;
    renderer.setSize(container.clientWidth, container.clientHeight);
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
}

function resetView() {
    camera.position.set(0, 4.5, 12);
    controls.target.set(0, 0, 0);
    controls.update();
    if (moleculeGroup) moleculeGroup.rotation.set(0, 0, 0);
    markTool("Reset view");
}

function takeScreenshot() {
    const link = document.createElement("a");
    link.download = `${state.molecule.name.replace(/\s+/g, "-").toLowerCase()}-chemcraft.png`;
    link.href = renderer.domElement.toDataURL("image/png");
    link.click();
    markTool("Screenshot export");
}

function toggleFullscreen() {
    const target = $("canvasWrap");
    if (!document.fullscreenElement) target.requestFullscreen();
    else document.exitFullscreen();
    markTool("Fullscreen lab");
}

function toggleFavorite() {
    toggleSet(state.favorites, state.molecule.id);
    localStorage.setItem("cc-favorites", JSON.stringify([...state.favorites]));
    markTool("Favorites");
    renderInspector();
    renderLibrary();
}

function markLearned() {
    state.learned.add(state.molecule.id);
    localStorage.setItem("cc-learned", JSON.stringify([...state.learned]));
    markTool("Mark learned");
    renderProgress();
}

function markTool(title) {
    state.completedTools.add(title);
    localStorage.setItem("cc-completed-tools", JSON.stringify([...state.completedTools]));
    renderProgress();
}

function showFlashcard() {
    const molecule = state.molecule;
    openModal(`
        <p class="eyebrow">Flashcard</p>
        <h2>${molecule.name}</h2>
        <div class="workspace-grid" style="margin-top:14px">
            <article class="info-card"><h3>Formula</h3><p>${molecule.displayFormula}</p></article>
            <article class="info-card"><h3>Shape</h3><p>${molecule.type}</p></article>
            <article class="info-card"><h3>Remember</h3><p>${molecule.facts[0]}</p></article>
        </div>`);
    markTool("Flashcards");
}

function showPassport() {
    const molecule = state.molecule;
    const counts = Object.entries(atomCounts(molecule)).map(([symbol, count]) => `${count} ${ELEMENTS[symbol].name}`).join(" · ");
    openModal(`
        <div class="passport">
            <p class="eyebrow">Molecule Passport</p>
            <h2>${molecule.name}</h2>
            <p class="mono">${molecule.displayFormula}</p>
            <div class="workspace-grid" style="margin-top:14px">
                <article class="info-card"><h3>Identity</h3><p>${molecule.type}<br>${molecule.category}<br>${molecule.level}</p></article>
                <article class="info-card"><h3>Composition</h3><p>${counts}</p></article>
                <article class="info-card"><h3>Signature Fact</h3><p>${molecule.facts[0]}</p></article>
                <article class="info-card"><h3>Teacher Question</h3><p>${teacherQuestion(molecule)}</p></article>
                <article class="info-card"><h3>Safety</h3><p>${molecule.safety}</p></article>
                <article class="info-card"><h3>Real World</h3><p>${molecule.realWorld}</p></article>
            </div>
        </div>`);
    markTool("Molecule passport");
}

function showTeacherModal() {
    const molecule = state.molecule;
    openModal(`
        <p class="eyebrow">Teacher Impress Mode</p>
        <h2>${molecule.name} mini presentation</h2>
        <div class="workspace-grid" style="margin-top:14px">
            <article class="info-card"><h3>Opening line</h3><p>${molecule.summary}</p></article>
            <article class="info-card"><h3>Ask the class</h3><p>${teacherQuestion(molecule)}</p></article>
            <article class="info-card"><h3>Wow fact</h3><p>${molecule.facts[0]}</p></article>
            <article class="info-card"><h3>Safety angle</h3><p>${molecule.safety}</p></article>
            <article class="info-card"><h3>Misconception</h3><p>${molecule.misconceptions[0]}</p></article>
            <article class="info-card"><h3>Demo idea</h3><p>Rotate the 3D model, turn on labels, then compare polarity and geometry.</p></article>
        </div>`);
}

function openModal(html) {
    $("modalContent").innerHTML = html;
    $("modal").classList.remove("hidden");
}

function closeModal() {
    $("modal").classList.add("hidden");
}

function exportStudyPack() {
    const molecule = state.molecule;
    const text = [
        `ChemCraft Study Pack: ${molecule.name}`,
        `Formula: ${molecule.displayFormula}`,
        `Type: ${molecule.type}`,
        `Molar mass: ${molecule.molarMass} g/mol`,
        `Bond angle: ${molecule.bondAngle}`,
        `Polarity: ${molecule.polarity}`,
        "",
        `Summary: ${molecule.summary}`,
        `Uses: ${molecule.uses}`,
        `Safety: ${molecule.safety}`,
        "",
        "Wow facts:",
        ...molecule.facts.map((fact) => `- ${fact}`),
        "",
        "Misconceptions:",
        ...molecule.misconceptions.map((item) => `- ${item}`)
    ].join("\n");
    downloadText(`${molecule.id}-study-pack.txt`, text);
    markTool("Export study pack");
}

function saveNote() {
    const input = $("noteInput");
    const text = input.value.trim();
    if (!text) return;
    const key = noteKey();
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    saved.unshift({ text, date: new Date().toLocaleString() });
    localStorage.setItem(key, JSON.stringify(saved));
    input.value = "";
    markTool("Saved notes");
    renderNotes();
}

function exportNotes() {
    const saved = JSON.parse(localStorage.getItem(noteKey()) || "[]");
    const text = saved.map((note) => `[${note.date}]\n${note.text}`).join("\n\n---\n\n");
    downloadText(`${state.molecule.id}-notes.txt`, text || "No notes yet.");
    markTool("Export notes");
}

function clearNotes() {
    if (!confirm("Clear notes for this molecule?")) return;
    localStorage.removeItem(noteKey());
    renderNotes();
}

function noteKey() {
    return `cc-notes-${state.molecule.id}`;
}

function randomMolecule() {
    const choices = MOLECULES.filter((molecule) => molecule.id !== state.molecule.id);
    selectMolecule(choices[Math.floor(Math.random() * choices.length)].id);
    markTool("Random molecule");
}

function toggleTheme() {
    document.documentElement.classList.toggle("light");
    $("themeBtn").textContent = document.documentElement.classList.contains("light") ? "☀" : "☾";
    markTool("Light/dark theme");
}

function togglePresentation() {
    document.body.classList.toggle("presentation");
    const active = document.body.classList.contains("presentation");
    document.querySelector(".left-rail").style.display = active ? "none" : "";
    document.querySelector(".right-rail").style.display = active ? "none" : "";
    document.querySelector(".app-shell").style.gridTemplateColumns = active ? "1fr" : "";
    markTool("Presentation mode");
}

function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

function pickOthers(field, id, count) {
    return shuffle(MOLECULES.filter((molecule) => molecule.id !== id).map((molecule) => molecule[field])).slice(0, count);
}

function shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
}

function sharedElements(a, b) {
    const left = new Set(a.atoms.map((atom) => atom[0]));
    return [...new Set(b.atoms.map((atom) => atom[0]))].filter((symbol) => left.has(symbol));
}

function similarityHint(a, b) {
    if (a.category === b.category) return "Same category, different molecular story.";
    if (sharedElements(a, b).length) return "They share elements but behave differently.";
    return "Very different chemistry families.";
}

function teacherQuestion(molecule) {
    if (molecule.polarity.includes("Polar")) return `How does the shape of ${molecule.name} help explain why it is polar?`;
    if (molecule.category === "Ionic") return `Why does ${molecule.name} form ions or a lattice instead of a simple covalent molecule?`;
    return `Why can ${molecule.name} have polar bonds but still behave as nonpolar overall?`;
}

function propertyScores(molecule) {
    const atomCount = molecule.atoms.length;
    const elementCount = Object.keys(atomCounts(molecule)).length;
    const massScore = Math.min(100, Math.round((molecule.molarMass / 200) * 100));
    const complexity = Math.min(100, atomCount * 7 + elementCount * 8);
    const polarity = molecule.polarity.includes("Nonpolar") ? 25 : molecule.polarity.includes("Ionic") ? 92 : 76;
    const classroom = Math.min(100, molecule.facts.length * 18 + molecule.misconceptions.length * 16 + 20);
    return {
        Mass: Math.max(12, massScore),
        Complexity: complexity,
        Polarity: polarity,
        Safety: molecule.safety.includes("Safe") ? 38 : 78,
        Teaching: classroom
    };
}

function radarSvg(scores) {
    const labels = Object.keys(scores);
    const values = Object.values(scores);
    const center = 85;
    const maxRadius = 64;
    const points = values.map((value, index) => {
        const angle = (-Math.PI / 2) + (index / values.length) * Math.PI * 2;
        const radius = (value / 100) * maxRadius;
        return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`;
    }).join(" ");
    const axes = labels.map((label, index) => {
        const angle = (-Math.PI / 2) + (index / labels.length) * Math.PI * 2;
        const x = center + Math.cos(angle) * maxRadius;
        const y = center + Math.sin(angle) * maxRadius;
        const tx = center + Math.cos(angle) * 78;
        const ty = center + Math.sin(angle) * 78;
        return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="rgba(237,247,255,.18)"/><text x="${tx}" y="${ty}" text-anchor="middle" fill="currentColor" font-size="9">${label}</text>`;
    }).join("");
    return `
        <svg class="radar" viewBox="0 0 170 170" role="img" aria-label="Molecule property radar">
            <polygon points="85,21 146,65 123,137 47,137 24,65" fill="none" stroke="rgba(237,247,255,.16)"/>
            <polygon points="85,42 126,72 111,120 59,120 44,72" fill="none" stroke="rgba(237,247,255,.12)"/>
            ${axes}
            <polygon points="${points}" fill="rgba(70,230,255,.28)" stroke="#46e6ff" stroke-width="2"/>
        </svg>`;
}

function reactionFor(molecule, reagentId) {
    const category = molecule.category;
    const polar = molecule.polarity.includes("Polar") || molecule.polarity.includes("Ionic");
    const hasCarbonate = molecule.id === "calcium-carbonate";
    const hasAlcohol = molecule.id === "ethanol";
    const hasFuel = ["methane", "ethanol", "caffeine", "benzene"].includes(molecule.id);

    if (reagentId === "water") {
        return {
            tag: "Solubility Test",
            title: polar ? "Likely interaction with water" : "Limited mixing expected",
            body: polar ? `${molecule.name} has polar or ionic character, so water can interact with charged or partially charged regions.` : `${molecule.name} is mostly nonpolar, so it does not mix strongly with water.`,
            teacher: "Connect polarity to the phrase like dissolves like."
        };
    }
    if (reagentId === "acid") {
        return {
            tag: "Acid Challenge",
            title: hasCarbonate ? "Fizzing carbon dioxide clue" : category === "Ionic" ? "Ion exchange may occur" : "Look for protonation sites",
            body: hasCarbonate ? "Carbonates react with acids to release carbon dioxide gas, so bubbles are the key observation." : `${molecule.name} may change if it has basic atoms, ionic sites, or acid-sensitive bonds.`,
            teacher: "Ask students what visible evidence proves a chemical change."
        };
    }
    if (reagentId === "base") {
        return {
            tag: "Base Test",
            title: molecule.type.includes("acid") || molecule.name.includes("Acid") ? "Neutralization idea" : "Basic condition check",
            body: molecule.type.includes("acid") || molecule.name.includes("Acid") ? `${molecule.name} can donate protons, so a base can form a salt or conjugate base.` : "A base may not visibly react, but it can reveal whether acidic hydrogens are present.",
            teacher: "Use this to explain acids, bases, and conjugate pairs."
        };
    }
    if (reagentId === "heat") {
        return {
            tag: "Thermal Stress",
            title: hasCarbonate ? "Possible decomposition at high heat" : "Energy changes motion first",
            body: hasCarbonate ? "Many carbonates decompose when strongly heated, forming an oxide and carbon dioxide." : `Heating ${molecule.name} first increases molecular motion; stronger heating may cause phase change, burning, or decomposition depending on structure.`,
            teacher: "Separate physical change from chemical change."
        };
    }
    if (reagentId === "oxygen") {
        return {
            tag: "Oxidation",
            title: hasFuel ? "Combustion link" : "Oxidation possibility",
            body: hasFuel ? `${molecule.name} contains carbon-rich bonds, so oxygen plus ignition can form carbon dioxide and water.` : `${molecule.name} may already contain oxygen or exist as an oxidized compound, so reaction depends on conditions.`,
            teacher: "Balance carbon and hydrogen atoms to predict combustion products."
        };
    }
    return {
        tag: "Light Energy",
        title: molecule.id === "carbon-dioxide" ? "Photosynthesis connection" : "Energy absorption question",
        body: molecule.id === "carbon-dioxide" ? "Plants use light energy to convert carbon dioxide and water into glucose and oxygen." : `Light can trigger changes only if ${molecule.name} absorbs the right energy or has a light-sensitive bond.`,
        teacher: "Discuss why not every molecule reacts to visible light."
    };
}

function toggleSet(set, value) {
    if (set.has(value)) set.delete(value);
    else set.add(value);
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[char]));
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
