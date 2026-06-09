const $search = document.querySelector("#search");
const $countBadge = document.querySelector("#count-badge");
const $pokemonGrid = document.querySelector("#pokemon-grid");
const $detailEmpty = document.querySelector("#detail-empty");
const $detailContent = document.querySelector("#detail-content");
const $loadingBar = document.querySelector("#loading-bar");

const LIMIT = 151;
const TYPE_CLASSES = {
	normal: "t-normal",
	fire: "t-fire",
	water: "t-water",
	grass: "t-grass",
	electric: "t-electric",
	ice: "t-ice",
	fighting: "t-fighting",
	poison: "t-poison",
	ground: "t-ground",
	flying: "t-flying",
	psychic: "t-psychic",
	bug: "t-bug",
	rock: "t-rock",
	ghost: "t-ghost",
	dragon: "t-dragon",
	dark: "t-dark",
	steel: "t-steel",
	fairy: "t-fairy",
};

const STAT_LABELS = {
	hp: "HP",
	attack: "ATK",
	defense: "DEF",
	"special-attack": "Sp.ATK",
	"special-defense": "Sp.DEF",
	speed: "SPD",
};

let allPokemon = [];
let activeCard = null;

// ── FETCH ALL ──────────────────────────────────────────────
async function loadAll() {
	setLoadingBar(10);

	// 1) Get list
	const listRes = await fetch(
		`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}`,
	);
	const listData = await listRes.json();
	setLoadingBar(20);

	// 2) Fetch all details in parallel
	const total = listData.results.length;
	let done = 0;

	const promises = listData.results.map(async (item) => {
		const res = await fetch(item.url);
		const poke = await res.json();
		done++;
		setLoadingBar(20 + Math.round((done / total) * 75));
		return poke;
	});

	allPokemon = await Promise.all(promises);
	allPokemon.sort((a, b) => a.id - b.id);

	setLoadingBar(100);
	setTimeout(() => {
		$loadingBar.style.width = "0%";
	}, 400);

	$countBadge.textContent = `${allPokemon.length} Pokémon`;
	renderGrid(allPokemon);
}

// ── LOADING BAR ───────────────────────────────────────────
function setLoadingBar(pct) {
	$loadingBar.style.width = pct + "%";
}

// ── GRID ──────────────────────────────────────────────────
function renderGrid(list) {
	$pokemonGrid.innerHTML = "";

	if (list.length === 0) {
		$pokemonGrid.innerHTML = `<p style="color:var(--muted);font-size:.85rem;grid-column:1/-1;padding:1rem 0">Aucun résultat</p>`;
		return;
	}

	list.forEach((poke, i) => {
		const primaryType = poke.types[0].type.name;
		const typeClass = TYPE_CLASSES[primaryType] || "";

		const card = document.createElement("div");
		card.className = `poke-card ${typeClass}`;
		card.style.animationDelay = `${Math.min(i, 30) * 20}ms`;
		card.dataset.id = poke.id;

		card.innerHTML = `
<img src="${spriteUrl(poke)}" alt="${poke.name}" loading="lazy" />
<div class="poke-id">#${String(poke.id).padStart(3, "0")}</div>
<div class="poke-name">${poke.name}</div>
`;

		card.addEventListener("click", () => selectPokemon(poke, card));
		$pokemonGrid.appendChild(card);
	});
}

function spriteUrl(poke) {
	return (
		poke.sprites.other?.["official-artwork"]?.front_default ||
		poke.sprites.front_default ||
		""
	);
}

// ── DETAIL ────────────────────────────────────────────────
function selectPokemon(poke, card) {
	// Active card highlight
	if (activeCard) activeCard.classList.remove("active");
	activeCard = card;
	card.classList.add("active");

	const primaryType = poke.types[0].type.name;
	const typeClass = TYPE_CLASSES[primaryType] || "";

	// Banner type color
	const banner = document.querySelector("#detail-banner");
	banner.className = `detail-banner ${typeClass}`;

	// Image
	document.querySelector("#detail-img").src = spriteUrl(poke);
	document.querySelector("#detail-img").alt = poke.name;

	// ID / name
	document.querySelector("#detail-id").textContent =
		`#${String(poke.id).padStart(3, "0")}`;
	document.querySelector("#detail-name").textContent = poke.name;

	// Types
	const typesEl = document.querySelector("#detail-types");
	typesEl.innerHTML = poke.types
		.map((t) => {
			const tc = TYPE_CLASSES[t.type.name] || "";
			return `<span class="type-badge ${tc}">${t.type.name}</span>`;
		})
		.join("");

	// Infos
	document.querySelector("#d-height").textContent =
		`${(poke.height / 10).toFixed(1)} m`;
	document.querySelector("#d-weight").textContent =
		`${(poke.weight / 10).toFixed(1)} kg`;
	const ability = poke.abilities.find((a) => !a.is_hidden) || poke.abilities[0];
	document.querySelector("#d-ability").textContent = ability
		? ability.ability.name.replace("-", " ")
		: "—";

	// Stats
	const statsEl = document.querySelector("#detail-stats");
	statsEl.innerHTML = poke.stats
		.map((s) => {
			const label = STAT_LABELS[s.stat.name] || s.stat.name;
			const val = s.base_stat;
			const pct = Math.min(Math.round((val / 255) * 100), 100);
			return `
<div class="stat-row">
<span class="stat-label">${label}</span>
<span class="stat-val">${val}</span>
<div class="stat-bar-bg">
<div class="stat-bar" style="width:${pct}%"></div>
</div>
</div>
`;
		})
		.join("");

	// Show panel
	$detailEmpty.style.display = "none";
	$detailContent.classList.add("visible");
}

// ── SEARCH ────────────────────────────────────────────────
$search.addEventListener("input", () => {
	const q = $search.value.trim().toLowerCase();
	const filtered = allPokemon.filter(
		(p) => p.name.includes(q) || String(p.id).includes(q),
	);
	$countBadge.textContent = `${filtered.length} Pokémon`;
	renderGrid(filtered);
});

// ── START ─────────────────────────────────────────────────
loadAll();
