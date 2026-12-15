(function () {
    const CATEGORIES = {
        mairie: { label: "Mairie & Services publics", color: "#1e568a", icon: "fa-landmark" },
        salle: { label: "Salles & Équipements", color: "#2d7a47", icon: "fa-building-user" },
        patrimoine: { label: "Patrimoine & Sites", color: "#8c5a2b", icon: "fa-monument" },
        sentier: { label: "Sentiers & Nature", color: "#1f7a6e", icon: "fa-person-hiking" },
        association: { label: "Associations", color: "#6f42c1", icon: "fa-people-group" },
        commerce: { label: "Commerces & Producteurs", color: "#d96b27", icon: "fa-shop" },
        entreprise: { label: "Artisans & Bien-être", color: "#3d5a80", icon: "fa-briefcase" },
        sante: { label: "Santé & Secours", color: "#c0392b", icon: "fa-heart-pulse" },
        dechets: { label: "Tri & Déchets", color: "#5c7a29", icon: "fa-recycle" }
    };

    const LIEUX_BOISSET = [
        // --- MAIRIE & SERVICES ---
        {
            id: "mairie-boisset",
            nom: "Mairie de Boisset",
            cat: "mairie",
            lat: 45.323649, lng: 3.982670,
            desc: "Accueil administratif, secrétariat, état-civil et urbanisme.",
            pages: ["mairie", "services"],
            ancre: "#elus-agents"
        },
        {
            id: "salle-polyvalente",
            nom: "Salle Communale",
            cat: "salle",
            lat: 45.322957, lng: 3.982889,
            desc: "Location de salles communales, fêtes, repas associatifs et animations.",
            pages: ["mairie", "services", "vie-locale"],
            ancre: "#location-salles"
        },
        {
            id: "ecole-publique",
            nom: "École Publique de Boisset",
            cat: "mairie",
            lat: 45.322819, lng: 3.983126,
            desc: "École communale et restaurant scolaire.",
            pages: ["mairie", "services"],
            ancre: "#ecole-publique"
        },
        {
            id: "atelier-municipal",
            nom: "Atelier Technique Municipal",
            cat: "mairie",
            lat: 45.326131, lng: 3.991253,
            desc: "Services techniques et entretien de la commune.",
            pages: ["mairie"],
            ancre: "#agents"
        },
        {
            id: "pav-bourg",
            nom: "Point d'Apport Volontaire (Bourg)",
            cat: "dechets",
            lat: 45.32395, lng: 3.98385,
            desc: "Conteneurs de tri sélectif, verre et ordures ménagères.",
            pages: ["services"],
            ancre: "#dechets"
        },
        {
            id: "station-epuration",
            nom: "Station d'Épuration",
            cat: "dechets",
            lat: 45.32180, lng: 3.98520,
            desc: "Traitement des eaux usées communales.",
            pages: ["services"],
            ancre: "#eau-assainissement"
        },
        {
            id: "medecin-st-pal",
            nom: "Cabinet Médical (St-Pal-de-Chalencon)",
            cat: "sante",
            lat: 45.35620, lng: 3.95650,
            desc: "Dr Anaïs Rodriguez — 04 71 61 32 25.",
            pages: ["services"],
            ancre: "#sante"
        },

        // --- TERRITOIRE & PATRIMOINE ---
        {
            id: "eglise-boisset",
            nom: "Église Saint-Pierre de Boisset",
            cat: "patrimoine",
            lat: 45.323517, lng: 3.982403,
            desc: "Édifice historique au cœur du bourg de Boisset.",
            pages: ["territoire", "mairie"],
            ancre: "#patrimoine"
        },
        {
            id: "chapelle-st-roch",
            nom: "Chapelle Saint-Roch",
            cat: "patrimoine",
            lat: 45.32640, lng: 3.98480,
            desc: "Chapelle accueillant les expositions de l'association Les Arts du Plateau.",
            pages: ["territoire", "vie-locale"],
            ancre: "#patrimoine"
        },
        {
            id: "gorges-ance-passouira",
            nom: "Gorges de l'Ance & Barrage de Passouira",
            cat: "sentier",
            lat: 45.30850, lng: 3.96900,
            desc: "Site naturel remarquable, gorges sauvages et retenue hydroélectrique.",
            pages: ["territoire"],
            ancre: "#geographie"
        },
        {
            id: "coulee-lave",
            nom: "Coulée de Lave Basaltique",
            cat: "patrimoine",
            lat: 45.31750, lng: 3.97600,
            desc: "Formation géologique volcanique caractéristique du plateau.",
            pages: ["territoire"],
            ancre: "#geographie"
        },
        {
            id: "depart-sentiers",
            nom: "Départ des Sentiers de Découverte",
            cat: "sentier",
            lat: 45.32430, lng: 3.98220,
            desc: "Boucles pédestres balisées au départ de la place du village.",
            pages: ["territoire"],
            ancre: "#sentiers-decouverte"
        },

        // --- VIE LOCALE (Bourg & Hameaux) ---
        {
            id: "epicerie-associative",
            nom: "Épicerie Associative & Bibliothèque",
            cat: "association",
            lat: 45.32425, lng: 3.98235,
            desc: "Produits locaux, presse (lun-sam 9h-12h) et prêt gratuit de livres.",
            pages: ["vie-locale", "services"],
            ancre: "#prof-epicerie-associative"
        },
        {
            id: "place-marches",
            nom: "Place du Village (Marchés d'Été & Fêtes)",
            cat: "association",
            lat: 45.32445, lng: 3.98270,
            desc: "Marchés estivaux, fête patronale, rassemblements et animations.",
            pages: ["vie-locale"],
            ancre: "#animations"
        },
        {
            id: "eveil-des-delices",
            nom: "L'Éveil des Délices",
            cat: "commerce",
            lat: 45.32410, lng: 3.98180,
            desc: "Restaurant de village, cuisine de terroir et produits frais de saison.",
            pages: ["vie-locale"],
            ancre: "#commerces"
        },
        {
            id: "gaec-herm",
            nom: "GAEC de l'Herm — Au Plaisir Fermier & Animé Sens",
            cat: "commerce",
            lat: 45.33150, lng: 3.99420,
            desc: "Produits laitiers bios, glaces artisanales et ferme pédagogique/équestre (L'Herm).",
            pages: ["vie-locale"],
            ancre: "#commerces"
        },
        {
            id: "forez-a-cheval",
            nom: "Forez à Cheval",
            cat: "entreprise",
            lat: 45.32920, lng: 3.97210,
            desc: "Ferme équestre, cours, pension, randonnées et accueil de groupes.",
            pages: ["vie-locale"],
            ancre: "#entreprises"
        },
        {
            id: "tapordigital",
            nom: "TaporDigital",
            cat: "entreprise",
            lat: 45.32510, lng: 3.98110,
            desc: "Création de sites web, applications et assistance informatique.",
            pages: ["vie-locale"],
            ancre: "#entreprises"
        },
        {
            id: "katy-lengrand",
            nom: "Katy Lengrand — Sophrologie & Massages",
            cat: "entreprise",
            lat: 45.32515, lng: 3.98115,
            desc: "Séances de sophrologie certifiée et massages bien-être.",
            pages: ["vie-locale"],
            ancre: "#entreprises"
        }
    ];

    window.initCarteBoisset = function (containerId, pageKey) {
        const root = document.getElementById(containerId);
        if (!root || typeof L === "undefined") return;

        const lieuxPage = pageKey === "all"
            ? LIEUX_BOISSET
            : LIEUX_BOISSET.filter(l => l.pages.includes(pageKey));

        const catsPresentes = [...new Set(lieuxPage.map(l => l.cat))];
        const activeCats = new Set(catsPresentes);

        root.innerHTML = `
            <div class="carte-boisset-wrapper" style="background: rgba(255,255,255,0.95); border-radius: 16px; border-top: 4px solid var(--azur, #1e568a); box-shadow: 0 8px 24px rgba(24,34,46,0.08); padding: 18px; margin-bottom: 24px;">
                <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px;">
                    <div style="font-family: var(--font-titres, sans-serif); font-weight: 700; color: var(--dark, #18222e); font-size: 1rem;">
                        <i class="fa-solid fa-map-location-dot" style="color: var(--azur, #1e568a); margin-right: 6px;"></i>
                        Filtrer les lieux par catégorie :
                    </div>
                    <button type="button" id="${containerId}-reset" style="background: #eef2f6; border: 1px solid #d0d9e2; color: #18222e; border-radius: 20px; padding: 5px 14px; font-size: 0.82rem; font-weight: 600; cursor: pointer;">
                        Tout afficher (${lieuxPage.length})
                    </button>
                </div>
                <div id="${containerId}-legend" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px;"></div>
                <div id="${containerId}-map" style="width: 100%; height: 430px; border-radius: 12px; z-index: 1; border: 1px solid rgba(24,34,46,0.12);"></div>
            </div>
        `;

        const map = L.map(`${containerId}-map`, { scrollWheelZoom: false }).setView([45.3243, 3.9826], 14);
        L.tileLayer("https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}", {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.ign.fr/">IGN</a> - Plan IGN v2'
        }).addTo(map);

        const markersLayer = L.layerGroup().addTo(map);

        function createPin(catKey) {
            const c = CATEGORIES[catKey] || { color: "#1e568a", icon: "fa-location-dot" };
            return L.divIcon({
                className: "boisset-pin",
                html: `<div style="background:${c.color}; color:#fff; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2.5px solid #fff; box-shadow:0 3px 8px rgba(0,0,0,0.32); font-size:13px;"><i class="fa-solid ${c.icon}"></i></div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16],
                popupAnchor: [0, -16]
            });
        }

        function renderMarkers(fit) {
            markersLayer.clearLayers();
            const bounds = [];
            lieuxPage.forEach(lieu => {
                if (!activeCats.has(lieu.cat)) return;
                const c = CATEGORIES[lieu.cat];
                const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                const navUrl = isMobile
                    ? `geo:${lieu.lat},${lieu.lng}?q=${lieu.lat},${lieu.lng}(${encodeURIComponent(lieu.nom)})`
                    : `https://www.google.com/maps/search/?api=1&query=${lieu.lat},${lieu.lng}`;
                const pageFiles = { mairie: "mairie.html", services: "services.html", territoire: "activites.html", "vie-locale": "vie-locale.html" };
                const targetHref = (pageKey === "all" && lieu.pages.length > 0)
                    ? `${pageFiles[lieu.pages[0]] || ""}${lieu.ancre || ""}`
                    : (lieu.ancre || "");
                const lienAncre = targetHref
                    ? `<a href="${targetHref}" style="display:inline-flex; align-items:center; gap:5px; padding:6px 11px; border-radius:8px; background:${c.color}15; color:${c.color}; font-weight:700; text-decoration:none; font-size:0.8rem;">Voir la fiche <i class="fa-solid fa-arrow-right"></i></a>`
                    : "";
                const lienGps = `<a href="${navUrl}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:5px; padding:6px 11px; border-radius:8px; background:#1e568a; color:#ffffff; font-weight:700; text-decoration:none; font-size:0.8rem;"><i class="fa-solid fa-diamond-turn-right"></i> Ouvrir une carte</a>`;
                const marker = L.marker([lieu.lat, lieu.lng], { icon: createPin(lieu.cat) })
                    .bindPopup(`
                        <div style="min-width:210px; font-family:inherit;">
                            <span style="display:inline-block; background:${c.color}18; color:${c.color}; font-size:0.72rem; font-weight:700; padding:2px 8px; border-radius:10px; margin-bottom:4px;">${c.label}</span>
                            <div style="font-weight:700; font-size:0.98rem; color:#18222e; margin-bottom:4px;">${lieu.nom}</div>
                            <div style="font-size:0.85rem; color:#4a5568; line-height:1.4; margin-bottom:10px;">${lieu.desc}</div>
                            <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                ${lienGps}
                                ${lienAncre}
                            </div>
                        </div>
                    `);
                markersLayer.addLayer(marker);
                bounds.push([lieu.lat, lieu.lng]);
            });
            if (fit && bounds.length > 0) {
                map.fitBounds(bounds, { padding: [38, 38], maxZoom: 15 });
            }
        }

        function renderLegend() {
            const legendEl = document.getElementById(`${containerId}-legend`);
            legendEl.innerHTML = "";
            catsPresentes.forEach(catKey => {
                const c = CATEGORIES[catKey];
                const count = lieuxPage.filter(l => l.cat === catKey).length;
                const isActive = activeCats.has(catKey);
                const btn = document.createElement("button");
                btn.type = "button";
                btn.style.cssText = `
                    display: inline-flex; align-items: center; gap: 7px;
                    padding: 6px 13px; border-radius: 20px; font-size: 0.84rem; font-weight: 600; cursor: pointer;
                    transition: all 0.18s ease;
                    border: 1.5px solid ${c.color};
                    background: ${isActive ? c.color : "#ffffff"};
                    color: ${isActive ? "#ffffff" : c.color};
                    opacity: ${isActive ? "1" : "0.65"};
                `;
                btn.innerHTML = `<i class="fa-solid ${c.icon}"></i> ${c.label} <span style="font-size:0.75rem; opacity:0.85;">(${count})</span>`;
                btn.addEventListener("click", () => {
                    if (activeCats.has(catKey)) {
                        activeCats.delete(catKey);
                    } else {
                        activeCats.add(catKey);
                    }
                    map.on("click", function (e) {
            const lat = e.latlng.lat.toFixed(6);
            const lng = e.latlng.lng.toFixed(6);
            const snippet = `lat: ${lat}, lng: ${lng}`;
            L.popup()
                .setLatLng(e.latlng)
                .setContent(`
                    <div style="font-family:inherit; text-align:center;">
                        <div style="font-size:0.78rem; color:#4a5568; margin-bottom:4px;">Coordonnées relevées :</div>
                        <code style="display:block; background:#eef2f6; padding:4px 8px; border-radius:6px; font-size:0.85rem; margin-bottom:6px;">${snippet}</code>
                        <button type="button" onclick="navigator.clipboard.writeText('${snippet}'); this.textContent='Copié !';" style="background:#1e568a; color:#fff; border:none; border-radius:12px; padding:4px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">Copier</button>
                    </div>
                `)
                .openOn(map);
        });

        renderLegend();
                    renderMarkers(false);
                });
                legendEl.appendChild(btn);
            });
        }

        document.getElementById(`${containerId}-reset`).addEventListener("click", () => {
            catsPresentes.forEach(k => activeCats.add(k));
            map.on("click", function (e) {
            const lat = e.latlng.lat.toFixed(6);
            const lng = e.latlng.lng.toFixed(6);
            const snippet = `lat: ${lat}, lng: ${lng}`;
            L.popup()
                .setLatLng(e.latlng)
                .setContent(`
                    <div style="font-family:inherit; text-align:center;">
                        <div style="font-size:0.78rem; color:#4a5568; margin-bottom:4px;">Coordonnées relevées :</div>
                        <code style="display:block; background:#eef2f6; padding:4px 8px; border-radius:6px; font-size:0.85rem; margin-bottom:6px;">${snippet}</code>
                        <button type="button" onclick="navigator.clipboard.writeText('${snippet}'); this.textContent='Copié !';" style="background:#1e568a; color:#fff; border:none; border-radius:12px; padding:4px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">Copier</button>
                    </div>
                `)
                .openOn(map);
        });

        renderLegend();
            renderMarkers(true);
        });

        map.on("click", function (e) {
            const lat = e.latlng.lat.toFixed(6);
            const lng = e.latlng.lng.toFixed(6);
            const snippet = `lat: ${lat}, lng: ${lng}`;
            L.popup()
                .setLatLng(e.latlng)
                .setContent(`
                    <div style="font-family:inherit; text-align:center;">
                        <div style="font-size:0.78rem; color:#4a5568; margin-bottom:4px;">Coordonnées relevées :</div>
                        <code style="display:block; background:#eef2f6; padding:4px 8px; border-radius:6px; font-size:0.85rem; margin-bottom:6px;">${snippet}</code>
                        <button type="button" onclick="navigator.clipboard.writeText('${snippet}'); this.textContent='Copié !';" style="background:#1e568a; color:#fff; border:none; border-radius:12px; padding:4px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">Copier</button>
                    </div>
                `)
                .openOn(map);
        });

        renderLegend();
        renderMarkers(true);
    };
})();