/**
 * Team data for Black Bulls Lab
 */

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    /** Meta description (max ~155 caratteri) quando la bio è troppo lunga per essere usata intera. */
    seoDescription?: string;
    fullBio?: string; // Usiamo questo per la pagina singola
    formazione?: string[];
    qualifiche?: string[];
    imageUrl: string;
    socialUrl?: string;
}

export const teamMembers: TeamMember[] = [
    {
        id: "julian",
        name: "Julian Halili",
        role: "Fondatore e CEO",
        bio: "Fondatore di Black Bulls Lab: progetta i format dal vivo del laboratorio e ne segue l'organizzazione a Torino e in Piemonte.",
        fullBio: "Julian Halili ha fondato Black Bulls Lab a Torino per creare serate in cui il pubblico partecipa, invece di limitarsi a guardare.\n\nSi occupa dell'ideazione dei format e dell'organizzazione degli eventi: dal brief con il cliente alla scelta della location, fino alla regia della serata e al coordinamento delle persone coinvolte.",
        imageUrl: "", // Nessuna foto reale disponibile: la pagina mostra le iniziali.
        socialUrl: "",
        qualifiche: ["Organizzazione di eventi", "Business design", "Ospitalità di alta gamma", "Gestione di progetti"]
    },
    {
        id: "manuel",
        name: "Manuel Epifani",
        role: "Comico, Improvvisatore & MC",
        bio: "Comico di Stand-up e improvvisatore, porta sul palco l’assurdità della realtà con follia tra Torino e la Puglia.",
        fullBio: "Comico, improvvisatore, artista e, come ama definirsi lui stesso, 'aspirante benestante'.\n\nNato e cresciuto a Ostuni, in Puglia, inizia presto un pellegrinaggio svizzero rimbalzando tra Zurigo e Lugano. Dopo una crisi di nostalgia che lo riporta a sud per soli sei mesi, ammette che in fondo il nord ha il suo fascino. Punta la bussola e si trasferisce a Torino, scoprendo con piacere che, geograficamente parlando, è praticamente come rimanere in Puglia.\n\nSul palco, Manuel è un maestro nell'osservare e smontare la realtà. Porta in scena l’assurdità del quotidiano, mettendo a nudo le piccole nevrosi e le situazioni della vita di tutti i giorni, condendo il tutto con il suo inconfondibile pizzico di follia.\n\nOltre alle luci della ribalta, si dedica con passione alla didattica. È formatore di improvvisazione per ragazzi e giovani adulti e collabora attivamente con la Fondazione Time2, guidando preziosi corsi di improvvisazione teatrale dedicati a ragazzi con disabilità.",
        formazione: [
            "Officina del sole (corso di teatro per ragazzi)",
            "Quinta Tinta APS (improvvisazione)",
            "TAC (stand up & cabaret)",
            "Workshop ImproTeatro (con Alessandro Cassoni)",
            "Workshop ImproTeatro (con Deborah Fedrigucci)",
            "Workshop Voice (con Angela Semerano)"
        ],
        qualifiche: [
            "Stand Up Comedy",
            "Improvvisazione",
            "Cabaret",
            "MC (Master of Ceremonies)"
        ],
        imageUrl: "/images/team/emanuel-epifani.webp",
        socialUrl: "https://instagram.com/manuel_epifani"
    },
    {
        id: "maurizio",
        name: "Maurizio Percassi",
        role: "Stand-up Comedian, Improvvisatore & MC",
        seoDescription: "Maurizio Percassi, stand-up comedian e improvvisatore torinese: comicità osservazionale su vizi e situazioni quotidiane, con il pubblico al centro.",
        bio: "Nato e cresciuto a Torino, Maurizio trasforma ogni vizio e situazione quotidiana in materiale comico. Un artista che unisce ritmo, presenza scenica e una sincerità disarmante.", 
        fullBio: "Stand-up comedian e improvvisatore nato e cresciuto tra le strade di Torino, Maurizio Percassi è la prova vivente che la leggerezza è una cosa estremamente seria.\n\nLa sua è una comicità osservazionale: parla di vizi, di situazioni imbarazzanti e di quei pensieri inconfessabili che tutti noi facciamo, ma che solo lui ha il coraggio di urlare in un microfono. Maurizio scrive battute quotidianamente — spaziando dall'assurdo al quotidiano — guidato dalla convinzione che ridere di se stessi sia la forma più alta di intelligenza.\n\nMa Maurizio non è solo un uomo di parola. Il suo passato (e presente) si divide tra il bancone da barista e il palco da ballerino: un mix che gli ha conferito un ritmo e una presenza scenica fuori dal comune. Per lui, ogni incontro o imprevisto della vita è materiale fertile per lo show, per questo l'interazione con il pubblico è una parte centrale dei suoi spettacoli.",
        formazione: [
            "Corso di Stand-up Comedy e Improvvisazione (Scuola Maigret e Magritte)",
            "Workshop intensivo con BeComedy",
            "Teatro Fisico (con Federica Buzzi)"
        ],
        qualifiche: [
            "Stand-up Comedy",
            "Improvvisazione Teatrale",
            "Cabaret",
            "MC (Master of Ceremonies)"
        ],
        imageUrl: "/images/team/maurizio-percasi-v2.webp", 
        socialUrl: "https://instagram.com/maurizio_percassi"
    }
];
