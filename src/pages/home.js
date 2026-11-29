import React, { useRef, useEffect } from 'react'
import { Container, Row, Col, Card, ListGroup, Carousel, Badge } from 'react-bootstrap';
import { useAuth } from '../pages/context/AuthContext';

function Home() {
    const { user } = useAuth();

    function CorporationIframe({ demoUrl }) {
        const iframeRef = useRef(null);

        useEffect(() => {
            const iframe = iframeRef.current;
            if (iframe) {
                const origin = new URL(demoUrl).origin;
                iframe.onload = () => {
                    iframe.contentWindow?.postMessage({ type: "HIDE_COOKIES_BANNER" }, origin);
                };
            }
        }, [demoUrl]);

        return (
            <iframe
                ref={iframeRef}
                src={demoUrl}
                width="100%"
                height="1000px"
                title="Corporation"
                style={{ border: '1px solid #ddd', borderRadius: '8px' }}
            />
        );
    }

    const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

    const formattaDurata = (inizio, fine) => {
        const f = fine ?? new Date();
        const tot = (f.getFullYear() - inizio.getFullYear()) * 12 + f.getMonth() - inizio.getMonth() + 1;
        const anni = Math.floor(tot / 12);
        const mesi = tot % 12;
        const parti = [];
        if (anni) parti.push(`${anni} ${anni === 1 ? "anno" : "anni"}`);
        if (mesi) parti.push(`${mesi} ${mesi === 1 ? "mese" : "mesi"}`);
        return parti.join(" e ");
    };

    const formattaPeriodo = (inizio, fine) =>
        `${MESI[inizio.getMonth()]} ${inizio.getFullYear()} - ` +
        (fine ? `${MESI[fine.getMonth()]} ${fine.getFullYear()}` : "Presente") +
        ` · ${formattaDurata(inizio, fine)}`;


    const Competenze = ({ lista }) => (
        <div className="d-flex flex-wrap gap-2 mt-2">
            {lista.map((c) => (
                <Badge key={c} bg="light" text="dark" className="border fw-normal">
                    {c}
                </Badge>
            ))}
        </div>
    );

    const esperienze = [
        {
            azienda: "Lipari Consulting",
            luogo: "Palermo, Sicilia, Italia · Ibrido",
            inizio: new Date(2025, 6),
            fine: null,
            descrizione:
                "Attività di analisi, implementazione e ottimizzazione di soluzioni tecnologiche per aziende di diverse dimensioni e settori.",
            ruoli: [
                {
                    titolo: "Tech Consulting",
                    tipo: "Tempo pieno",
                    inizio: new Date(2026, 3),
                    fine: null,
                    competenze: ["Robotic Process Automation (RPA)", "UiPath"],
                },
                {
                    titolo: "Tech Junior Consulting",
                    tipo: "Tempo pieno",
                    inizio: new Date(2025, 8),
                    fine: new Date(2026, 3),
                    competenze: ["UiPath", "Lingua inglese"],
                },
                {
                    titolo: "Tech Junior Consulting",
                    tipo: "Stage",
                    inizio: new Date(2025, 6),
                    fine: new Date(2025, 7),
                    competenze: ["Progettazione software", "UiPath"],
                },
            ],
        },
        {
            azienda: "BPER Banca",
            titolo: "Collaboratore esterno",
            tipo: "Part-time",
            luogo: "Da remoto",
            inizio: new Date(2026, 0),
            fine: null,
            competenze: ["UiPath", "Robotic Process Automation (RPA)"],
        },
        {
            azienda: "Sprint Reply IT",
            titolo: "Collaboratore esterno",
            tipo: "Tempo pieno",
            luogo: "Da remoto",
            inizio: new Date(2025, 8),
            fine: null,
            competenze: ["UiPath", "Lingua inglese"],
        },
        {
            azienda: "UniCredit",
            titolo: "Collaboratore esterno",
            tipo: "Tempo pieno",
            luogo: "Da remoto",
            inizio: new Date(2025, 8),
            fine: null,
            competenze: ["UiPath", "Robotic Process Automation (RPA)"],
        },
        {
            azienda: "Università degli Studi di Palermo",
            titolo: "Tutor per studenti diversamente abili e neurodiversi",
            tipo: "A contratto",
            luogo: "Palermo, Sicilia, Italia · In sede",
            inizio: new Date(2024, 0),
            fine: new Date(2025, 1),
            descrizione:
                "Attività di supporto personalizzato per studenti con bisogni educativi speciali, contribuendo alla piena inclusione accademica.",
            competenze: ["Comunicazione", "Lingua inglese"],
        },
    ];

    return (
        <Container className="mt-5">

            {user && (
                <Row className="mb-4 justify-content-center">
                    <Col md={8} className="text-center greeting-box">
                        <h2 className="greeting-title">Benvenuto, {user.firstName}!</h2>
                        <p className="greeting-message">Grazie per esserti registrato e per aver visitato il mio sito! Sono felice che tu abbia deciso di esplorare i miei progetti. Spero che troverai ciò che stai cercando.</p>
                    </Col>
                </Row>
            )}

            <Row className="justify-content-center my-4">
                <Col md={9}>
                    <Card className="border-primary shadow-sm bg-light rounded">
                        <Card.Body className="text-center p-4">
                            <h2 className="text-primary mb-3 fw-semibold">Chi Sono</h2>
                            <p>
                                Io sono <strong>Giampiero Barbaro</strong>, laureato alla magistrale di ingegneria informatica dell'Università di Palermo.
                                Sono un esperto ed appassionato che lavora per creare soluzioni innovative e personalizzate per ogni cliente.<br />Attualmente lavoro come Tech Consulting alla Lipari Consulting.
                            </p>
                            <p>
                                Non mi occupo solo di <strong>siti web</strong>, ma anche di <strong>mobile</strong>, soluzioni <strong>hardware</strong> ed <strong>embedded</strong>.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mt-4">
                <Col md={4} style={{ marginLeft: "auto" }}>
                    <Card className="mb-4 shadow-lg">
                        <Card.Img variant="top" src="tesi.jpg" />
                        <Card.Body>
                            <Card.Title className="text-center fs-4 fw-semibold mb-4 mt-2">
                                Guadagnare, imparare, applicare e responsabilizzare
                            </Card.Title>

                            <Row className="text-center mb-4">
                                <Col md={4}>
                                    <i className="bi bi-globe fs-1 text-info" />
                                    <h4 className="mt-2">5</h4>
                                    <p>Siti Web Creati</p>
                                </Col>
                                <Col md={4}>
                                    <i className="bi bi-phone fs-1 text-success" />
                                    <h4 className="mt-2">2</h4>
                                    <p>App Create</p>
                                </Col>
                                <Col md={4}>
                                    <i className="bi bi-cpu fs-1 text-danger" />
                                    <h4 className="mt-2">5</h4>
                                    <p>Computer Assemblati</p>
                                </Col>
                            </Row>

                            <p className="text-center fst-italic mb-4">
                                Mi impegno costantemente per eccellere in ogni compito che mi viene affidato, cercando di superare
                                le aspettative e affrontare le sfide con determinazione e creatività.
                            </p>

                            <hr />

                            <h5 className="text-center fw-semibold mt-4">Percorso Accademico</h5>
                            <ul className="timeline">
                                <li>
                                    <strong>2025</strong> – <u>Laurea Magistrale in Ingegneria Informatica</u> – Università di Palermo<br />
                                    Voto: <strong>🎯110 e Lode</strong><br />
                                    🏆Grande soddisfazione inaspettata ma gradita
                                </li>
                                <li>
                                    <strong>2022</strong> – <u>Laurea Triennale in Ingegneria Informatica</u> – Università di Palermo<br />
                                    Voto: <strong>🎯88/110</strong><br />
                                    🎓Primo ingegnere della mia famiglia
                                </li>
                                <li>
                                    <strong>2018</strong> – <u>Diploma di Maturità</u> presso Liceo Scientifico Benedetto Croce<br />
                                    Voto: <strong>🎯75/100</strong><br />
                                    📌Primo esame fallito della mia vita
                                </li>
                            </ul>

                            <hr />

                            <h5 className="fw-semibold mt-4">Tesi di Laurea</h5>
                            <p><strong>Titolo:</strong> Analisi comparativa e fine-tuning di Large Language Models per il Question-Answering in italiano sull’offerta formativa di Ateneo</p>
                            <p><strong>Materia:</strong> BIG-DATA</p>
                            <p><strong>Relatore:</strong> PIRRONE ROBERTO</p>
                            <p>
                                La tesi mi ha consentito di approfondire il campo del deep learning, con particolare attenzione ai Large Language Models,
                                concentrandomi sulle tecniche di inferenza (<em>in-context learning</em>) e fine-tuning (<strong>PEFT</strong>, <strong>LoRA</strong>, <strong>QLoRA</strong>, ecc.).
                            </p>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body>
                            <Card.Title className="fw-semibold mb-3">
                                Le Mie Lingue
                            </Card.Title>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <i className="bi bi-flag text-muted me-2" /> 🇬🇧 Inglese – <strong>C1</strong>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-flag text-muted me-2" /> 🇫🇷 Francese – <strong>A2</strong>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-flag text-muted me-2" /> 🇪🇸 Spagnolo – <strong>B1</strong>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-flag text-muted me-2" /> 🇩🇪 Tedesco – <strong>A1</strong>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-flag text-muted me-2" /> 🇨🇳 Cinese – <strong>Livello base</strong>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body className="text-center">
                            <Card.Title className="fw-semibold mb-3">
                                Patente di Guida
                            </Card.Title>
                            <Card.Text>
                                Possiedo la <strong>Patente B</strong>, valida su tutto il territorio nazionale ed europeo.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body>
                            <Card.Title className='fw-semibold mb-3'>
                                Attività Sportive
                            </Card.Title>
                            <Card.Text>
                                Mi dedico con passione all'allenamento con i pesi, seguendo uno stile amatoriale di powerlifting e streetlifting. L'obiettivo è migliorare la forza, la resistenza e la tecnica, con un focus particolare sullo sviluppo di un fisico equilibrato e funzionale.
                            </Card.Text>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <i className="bi bi-person-fill text-muted me-2" /> 🏋️‍♂️ Allenamento Pesistica – <strong>Powerlifting & Streetlifting</strong>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-calendar-date text-muted me-2" /> ⏰ Allenamenti Settimanali – 3/4 giorni a settimana
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <i className="bi bi-bar-chart-line text-muted me-2" /> 📊 Progressi – Focus su forza e miglioramento continuo nelle alzate principali
                                </ListGroup.Item>
                            </ListGroup>
                            <hr />
                            <p className="text-center fst-italic mb-4">
                                Lo sport non è solo una passione, ma un modo per mettermi alla prova ogni giorno, superando limiti fisici e mentali, cercando sempre di eccellere.
                            </p>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body>
                            <Card.Title className="fw-semibold mb-3">Esperienze Lavorative</Card.Title>
                            <ListGroup variant="flush">
                                {esperienze.map((exp) => (
                                    <ListGroup.Item
                                        key={`${exp.azienda}-${exp.inizio.getTime()}`}
                                        className="p-4 border-0 shadow-sm rounded-3 mb-4"
                                    >
                                        <div className="d-flex justify-content-between align-items-center gap-3 mb-2">
                                            <h5 className="text-dark mb-0">
                                                {exp.ruoli ? (
                                                    exp.azienda
                                                ) : (
                                                    <>
                                                        <strong>Ruolo:</strong> {exp.titolo}
                                                    </>
                                                )}
                                            </h5>
                                            <div className="d-flex gap-2 align-items-center">
                                                {!exp.fine && <Badge bg="success">Presente</Badge>}
                                                {!exp.ruoli && <Badge bg="secondary">{exp.azienda}</Badge>}
                                            </div>
                                        </div>

                                        <p className="mb-0 text-muted small lh-lg">
                                            {exp.ruoli
                                                ? `${formattaDurata(exp.inizio, exp.fine)} · ${exp.luogo}`
                                                : `${exp.tipo} · ${formattaPeriodo(exp.inizio, exp.fine)} · ${exp.luogo}`}
                                        </p>

                                        {exp.descrizione && (
                                            <p className="mt-3 mb-0 text-muted lh-base">
                                                <strong>Descrizione:</strong> {exp.descrizione}
                                            </p>
                                        )}

                                        {exp.ruoli && (
                                            <div className="mt-4 ps-4 border-start border-2">
                                                {exp.ruoli.map((r) => (
                                                    <div key={`${r.titolo}-${r.inizio.getTime()}`} className="mb-4">
                                                        <div className="fw-semibold text-dark mb-1">
                                                            <strong>Ruolo:</strong> {r.titolo}
                                                        </div>
                                                        <div className="text-muted small">
                                                            {r.tipo} · {formattaPeriodo(r.inizio, r.fine)}
                                                        </div>
                                                        <Competenze lista={r.competenze} />
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {exp.competenze && <Competenze lista={exp.competenze} />}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={5} style={{ marginRight: "auto" }}>
                    <Card className="mb-4 shadow-lg">
                        <Carousel>
                            <Carousel.Item>
                                <img
                                    className="d-block w-100"
                                    src="raspberry.jpg"
                                    alt="Terza immagine"
                                />
                            </Carousel.Item>
                            <Carousel.Item>
                                <img
                                    className="d-block w-100"
                                    src="latenza.jpg"
                                    alt="Seconda immagine"
                                />
                            </Carousel.Item>
                        </Carousel>
                        <Card.Body className='mt-2' >
                            <Card.Title className='fw-semibold' >Le Mie Competenze</Card.Title>
                            <br />
                            <Card.Text>
                                <ListGroup>
                                    <ListGroup.Item>Office Suite (Word, Power Point, Excel)</ListGroup.Item>
                                    <ListGroup.Item>Web Browser (Basic Browser, Tor Browser, Strumenti Di Sviluppo Web)</ListGroup.Item>
                                    <ListGroup.Item>CAD</ListGroup.Item>
                                    <ListGroup.Item>HTML / CSS</ListGroup.Item>
                                    <ListGroup.Item>Assembly</ListGroup.Item>
                                    <ListGroup.Item>Forth</ListGroup.Item>
                                    <ListGroup.Item>C / C++</ListGroup.Item>
                                    <ListGroup.Item>Scrum Fundamentals Certified (SFC™) (Livello Base)</ListGroup.Item>
                                    <ListGroup.Item>Java / Java Enterprise / Jakarta (Jsp, Servlet, Spring Boot, Spring Security)</ListGroup.Item>
                                    <ListGroup.Item>PHP / Javascript (React, React Native, Bootstrap)</ListGroup.Item>
                                    <ListGroup.Item>Python (IA generativa (LLAMA, PHI, ecc...), Machine Learning, Deep Learning, Transformers, Reti Convoluzionali)</ListGroup.Item>
                                    <ListGroup.Item>RPA / UiPath (Studio, Orchestrator, Assistant) / Power Automate / Blue Prism</ListGroup.Item>
                                    <ListGroup.Item>Power Shell / Power Apps</ListGroup.Item>
                                    <ListGroup.Item>Microsoft Windows (Terminale, Registro, Gestione Avanzata Della Sicurezza (Liste di controllo degli accessi, Ruoli, ecc...), Backup, Rispristino, ecc...)</ListGroup.Item>
                                    <ListGroup.Item>Linux (Idem Come Windows)</ListGroup.Item>
                                    <ListGroup.Item>Android (Terminale, Modifica e Firma APK, Applicazione Web Mobile, Root, Sviluppo, ecc...)</ListGroup.Item>
                                    <ListGroup.Item>DBMS (MySQL, MongoDB)</ListGroup.Item>
                                    <ListGroup.Item>GitHub</ListGroup.Item>
                                    <ListGroup.Item>Hardware (Desktop, Laptop, Smartphone, Raspberry)</ListGroup.Item>
                                </ListGroup>
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Img variant="top" src="laurea.jpg" />
                        <Card.Body>
                            <Card.Title className='fw-semibold' >La Mia Missione</Card.Title>
                            <Card.Text>
                                Offrire soluzioni pratiche e avanzate, sempre al passo con le ultime tendenze del mercato.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body>
                            <Card.Img variant="top" src="barbaroapp_qrcode.jpg" />
                            <Card.Title className='fw-semibold' >App Personale</Card.Title>
                            <Card.Text>
                                Scansiona il codice QR con il tuo smartphone per scaricare l'App.
                                (solo Android)
                            </Card.Text>
                        </Card.Body>
                    </Card>
                    <Card className="mb-4 shadow-lg">
                        <Card.Body>
                            <div style={{ marginBottom: "10px" }}>
                                <CorporationIframe key={0} demoUrl="https://corporationpage.vercel.app" />
                            </div>
                            <Card.Title className='fw-semibold' >Corporation</Card.Title>
                            <Card.Text>
                                Sito Web Aziendale
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Home;