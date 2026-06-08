const $search = document.querySelector("#search");
const $countBadge = document.querySelector("#count-badge");
const $gridPanel = document.querySelector("#grid-panel");
const $pokemonGrid = document.querySelector("#pokemon-grid");
const $detailEmpty = document.querySelector("#detail-empty");
const $pokeballIcon = document.querySelector(".pokeball-icon");

async function searchPokemon(name) {
	const LIMIT = 151;
	const reponse = await fetch(`https://pokeapi.co/api/v2/pokemon`);
	const data = await reponse.json();
	console.log(data);
}

function grid() {
	const $grid = document.createElement("div");
	const $img = document.createElement("img");
	const $name1 = document.createElement("p");
	const $id = document.createElement("p");

	$Name1.textContent = mob.name;

	$gridPanel.appendChild($grid);
	$grid.appendChild($img);
	$grid.appendChild($id);
	$grid.appendChild($name1);
}

function poke() {
	const $div1 = document.createElement("div");
	const $img = document.createElement("img");
	const $id = document.createElement("p");
	const $name = document.createElement("p");
	const $type = document.createElement("p");
	const $div2 = document.createElement("div");
	const $info = document.createElement("p");
	const $taile = document.createElement("p");
	const $taileNum = document.createElement("p");
	const $poids = document.createElement("p");
	const $poidsNum = document.createElement("p");
	const $capasite = document.createElement("p");
	const $capasiteNum = document.createElement("p");
	const $div10 = document.createElement("div");
	const $div20 = document.createElement("div");
	const $div30 = document.createElement("div");
	const $div3 = document.createElement("div");
	const $stats = document.createElement("p");
	const $div100 = document.createElement("div");
	const $hp = document.createElement("p");
	const $hpNum = document.createElement("p");
	const $hpBar = document.createElement("div");
	const $div200 = document.createElement("div");
	const $atk = document.createElement("p");
	const $atkNum = document.createElement("p");
	const $atkBar = document.createElement("div");
	const $div300 = document.createElement("div");
	const $def = document.createElement("p");
	const $defNum = document.createElement("p");
	const $defBar = document.createElement("div");
	const $div400 = document.createElement("div");
	const $spa = document.createElement("p");
	const $spaNum = document.createElement("p");
	const $spaBar = document.createElement("div");
	const $div500 = document.createElement("div");
	const $spd = document.createElement("p");
	const $spdNum = document.createElement("p");
	const $spdBar = document.createElement("div");
	const $div600 = document.createElement("div");
	const $sfd = document.createElement("p");
	const $sfdNum = document.createElement("p");
	const $sfdBar = document.createElement("div");

	$Name1.textContent = mob.name;

	$detailEmpty.appendChild($div1);
	$div1.appendChild($div2);
	$div1.appendChild($div3);
	$div2.appendChild($img);
	$div2.appendChild($id);
	$div2.appendChild($name);
	$div2.appendChild($type);
	$div3.appendChild($info);
	$div3.appendChild($div10);
	$div3.appendChild($div20);
	$div3.appendChild($div30);
	$div10.appendChild($taile);
	$div10.appendChild($taileNum);
	$div20.appendChild($poids);
	$div20.appendChild($poidsNum);
	$div30.appendChild($capasite);
	$div30.appendChild($capasiteNum);
}

searchPokemon();
