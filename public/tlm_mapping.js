const objectclassMap = {
    "TLM_GEBAEUDE": "Gebäude",
    "TLM_ALPENHUETTE": "Berghütte",
    "TLM_SEILBAHN": "Seilbahn",
    "TLM_SEILBAHN_BERG": "Seilbahn Bergstation",
    "TLM_SEILBAHN_TAL": "Seilbahn Talstation",
    "TLM_GASTHAUS": "Gasthof",
    "TLM_SPIELPLATZ": "Spielplatz",
    "TLM_ALP": "Alp",
    "TLM_STRASSE": "Straße",
    "TLM_GEWAESSER_FLAE": "Gewässer (Fläche)",
    "TLM_GEWAESSER_LIN": "Gewässer (Linie)",
    "TLM_FELS": "Fels",
    "TLM_WALD": "Wald",
    "TLM_SKILIFT": "Skilift",
    "TLM_BERUFSSCHULE": "Berufsschule"
};

function iconForType(type) {
    let iconURL;
    switch(type) {
        case 'TLM_GEBAEUDE':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_ALPENHUETTE':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_SEILBAHN':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_SEILBAHN_BERG':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_SEILBAHN_TAL':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_GASTHAUS':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_SPIELPLATZ':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_ALP':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_STRASSE':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_GEWAESSER_FLAE':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_GEWAESSER_LIN':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_FELS':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_WALD':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_SKILIFT':
            iconURL = '/icons/search-pin.svg';
            break;
        case 'TLM_BERUFSSCHULE':
            iconURL = '/icons/search-pin.svg';
            break;
    }

    const icon = L.icon({
        iconUrl,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });

    return icon
}