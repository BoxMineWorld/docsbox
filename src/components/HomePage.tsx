import Link from "@docusaurus/Link";
import {
  IconArchive,
  IconBrandDiscord,
  IconBrandWhatsapp,
  IconCalendarTime,
  IconCloudComputing,
  IconDatabase,
  IconFiles,
  IconLockAccess,
  IconMessages,
  IconPuzzle,
  IconServer2,
  IconServerBolt,
  IconTerminal2,
  IconUsers,
  IconWallet,
  IconWorld,
} from "@tabler/icons-react";
import CodeBlock from "@theme/CodeBlock";
import React from "react";
import styles from "./home.module.css";
import ServerDemo from "./ServerDemo";

const TASKS = [
  { icon: IconServerBolt, text: "Crear mi primer servidor", to: "/docs/dashboard/servidores" },
  { icon: IconTerminal2, text: "Entender la consola", to: "/docs/panel/console" },
  { icon: IconLockAccess, text: "Subir archivos por SFTP", to: "/docs/panel/sftp" },
  { icon: IconWorld, text: "Conectar mi dominio", to: "/docs/panel/proxy" },
  { icon: IconCalendarTime, text: "Programar reinicios y copias", to: "/docs/panel/schedules" },
  { icon: IconBrandWhatsapp, text: "Configurar LunaBot en WhatsApp", to: "/docs/lunabot/configuracion" },
];

const STEPS = [
  {
    title: "Crea una clave",
    text: (
      <>
        En <Link href="https://boxmineworld.com/api-keys">boxmineworld.com/api-keys</Link>, con los
        permisos justos y fecha de caducidad.
      </>
    ),
    code: 'export BOXMINE_KEY="boxi_..."',
  },
  {
    title: "Busca tu servidor",
    text: <>La lista trae el identificador de cada uno.</>,
    code: 'curl "https://api.boxmineworld.com/client/servers" \\\n  -H "Authorization: Bearer $BOXMINE_KEY"',
  },
  {
    title: "Enciéndelo",
    text: <>La misma ruta sirve para apagarlo y reiniciarlo.</>,
    code: 'curl -X POST "https://api.boxmineworld.com/client/servers/ID/power" \\\n  -H "Authorization: Bearer $BOXMINE_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"action":"start"}\'',
  },
];

const AREAS = [
  { icon: IconServer2, name: "Servidores", page: "servidores" },
  { icon: IconCloudComputing, name: "MVPS", page: "mvps" },
  { icon: IconFiles, name: "Archivos", page: "archivos" },
  { icon: IconArchive, name: "Copias", page: "copias-de-seguridad" },
  { icon: IconDatabase, name: "Bases de datos", page: "bases-de-datos" },
  { icon: IconWorld, name: "Dominios", page: "red-y-dominios" },
  { icon: IconUsers, name: "Colaboradores", page: "colaboradores" },
  { icon: IconPuzzle, name: "Plugins y mods", page: "plugins-y-mods" },
  { icon: IconWallet, name: "Saldo y compras", page: "saldo-y-compras" },
  { icon: IconMessages, name: "Mensajes", page: "social" },
];

export default function HomePage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <h1>Guías para tu servidor y una API para automatizarlo</h1>
          <p>
            Aprende a usar el panel de BoxMine paso a paso, o controla tus servidores y tus MVPS
            desde tu propio código.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} to="/docs/welcome">
              Ver las guías
            </Link>
            <Link className={styles.secondary} to="/docs/api/introduccion">
              Empezar con la API
            </Link>
          </div>
        </div>
        <ServerDemo />
      </section>

      <section className={styles.section}>
        <h2>¿Qué quieres hacer?</h2>
        <ul className={styles.tasks}>
          {TASKS.map(({ icon: Icon, text, to }) => (
            <li key={to}>
              <Link to={to}>
                <Icon size={24} stroke={1.75} aria-hidden />
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Tu primera petición a la API</h2>
        <ol className={styles.steps}>
          {STEPS.map(({ title, text, code }) => (
            <li key={title}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <CodeBlock language="bash">{code}</CodeBlock>
            </li>
          ))}
        </ol>
        <p className={styles.after}>
          Con la API también puedes manejar esto. Está todo en la{" "}
          <Link to="/docs/api/referencia">referencia</Link>.
        </p>
        <ul className={styles.areas}>
          {AREAS.map(({ icon: Icon, name, page }) => (
            <li key={page}>
              <Link to={`/docs/api/referencia/${page}`}>
                <Icon size={20} stroke={1.75} aria-hidden />
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.help}`}>
        <div>
          <h2>¿No lo encuentras?</h2>
          <p>Pregunta en nuestro Discord. Te contesta el equipo y la comunidad.</p>
        </div>
        <Link
          className={styles.secondary}
          href="https://discord.com/servers/boxmine-world-host-bot-651776838976143392"
        >
          <IconBrandDiscord size={22} aria-hidden />
          Entrar en Discord
        </Link>
      </section>
    </main>
  );
}
