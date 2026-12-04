import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { getHotelek, postHotel, deleteHotel } from "./app.js";

async function listazas() {
  const hotelek = await getHotelek();
  const hotelLista = document.getElementById("hotelLista");
  hotelLista.replaceChildren();

  hotelek.forEach((hotel) => {
    const tr = document.createElement("tr");
    const nev = document.createElement("td");
    nev.textContent = hotel.nev;
    const ar = document.createElement("td");
    ar.textContent = hotel.ar + "Ft";

    const elerheto = document.createElement("td");
    elerheto.textContent = hotel.elerheto ? "Igen" : "Nem";

    const csillagok = document.createElement("td");
    csillagok.textContent = "★".repeat(hotel.csillagok);
    csillagok.className = "text-warning fw-bold";

    const wellness = document.createElement("td");
    wellness.textContent = hotel.wellness ? "Igen" : "Nem";

    const muvelet = document.createElement("td");
    const torlesGomb = document.createElement("button");
    torlesGomb.textContent = "Törlés";
    torlesGomb.className = "btn btn-danger";

    torlesGomb.addEventListener("click", () => {
      torles(hotel.id);
    });

    muvelet.appendChild(torlesGomb);
    tr.appendChild(nev);
    tr.appendChild(ar);
    tr.appendChild(elerheto);
    tr.appendChild(csillagok);
    tr.appendChild(wellness);
    tr.appendChild(muvelet);
    hotelLista.appendChild(tr);
  });

  statisztika(hotelek);
}

async function hozzaadas(event) {
  event.preventDefault();
  const nev = document.getElementById("nev").value.trim();
  const ar = Number(document.getElementById("ar").value);
  const csillagok = Number(document.getElementById("csillagok").value);
  const elerheto = document.getElementById("elerheto").checked;
  const wellness = document.getElementById("wellness").checked;

  if (nev === "") {
    alert("Hibás hotelnév!");
    return;
  }

  if (!Number.isInteger(ar) || ar <= 0) {
    alert("Az ár pozitív egész szám legyen!");
    return;
  }

  if (!Number.isInteger(csillagok) || csillagok < 1 || csillagok > 5) {
    alert("A csillagok száma 1 és 5 közötti egész szám legyen!");
    return;
  }

  const ujHotel = {
    nev: nev,
    ar: ar,
    csillagok: csillagok,
    elerheto: elerheto,
    wellness: wellness,
  };

  const sikeres = await postHotel(ujHotel);

  if (sikeres) {
    document.getElementById("hotelForm").reset();
    await listazas();
  } else {
    alert("Nem jött össze!");
  }
}

async function torles(id) {
  if (confirm("Biztosan törlöd ezt a hotelt?")) {
    const sikeres = await deleteHotel(id);
    if (sikeres) {
      await listazas();
    } else {
      alert("Sikertelen törlés!");
    }
  }
}

function statisztika(hotelek) {
  const darab = hotelek.length;
  let osszeg = 0;
  let elerhetoDb = 0;
  let wellnessDb = 0;
  hotelek.forEach((hotel) => {
    osszeg += hotel.ar;
    if (hotel.elerheto) {
      elerhetoDb++;
    }
    if (hotel.wellness) {
      wellnessDb++;
    }
  });
  let atlag = 0;
  if (darab > 0) {
    atlag = osszeg / darab;
  }

  document.getElementById("darab").textContent = darab;
  document.getElementById("osszeg").textContent = osszeg + "Ft";
  document.getElementById("atlag").textContent = atlag.toFixed(0) + "Ft";
  document.getElementById("elerhetoDb").textContent = elerhetoDb;
  document.getElementById("wellnessDb").textContent = wellnessDb;
}

document.addEventListener("DOMContentLoaded", () => {
  listazas();
  document.getElementById("hotelForm").addEventListener("submit", hozzaadas);
});
