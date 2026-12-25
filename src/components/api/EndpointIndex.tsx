import Link from "@docusaurus/Link";
import { IconSearch } from "@tabler/icons-react";
import React, { useState } from "react";
import styles from "./api.module.css";
import { Method } from "./Endpoint";

interface Row {
  method: string;
  path: string;
  summary: string;
  page: string;
  tag: string;
  id: string;
}

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Every route, filtered as you type: each word has to appear somewhere in it. */
export default function EndpointIndex({ endpoints }: { endpoints: Row[] }) {
  const [query, setQuery] = useState("");
  const words = plain(query).split(/\s+/).filter(Boolean);
  const found = endpoints.filter((e) => {
    const text = plain(`${e.method} ${e.path} ${e.summary} ${e.tag}`);
    return words.every((word) => text.includes(word));
  });
  const tags = [...new Set(found.map((e) => e.tag))];
  return (
    <div>
      <label className={styles.search}>
        <IconSearch size={20} aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="encender, copia, archivos…"
          aria-label="Buscar una ruta"
        />
      </label>
      <p className={styles.count} role="status">
        {found.length ? `${found.length} rutas` : "Ninguna ruta coincide. Prueba con otra palabra."}
      </p>
      {tags.map((tag) => (
        <section key={tag} className={styles.group}>
          <h2>{tag}</h2>
          <ul>
            {found
              .filter((e) => e.tag === tag)
              .map((e) => (
                <li key={e.id}>
                  <Link className="plain" to={`/docs/api/referencia/${e.page}#${e.id}`}>
                    <Method method={e.method} />
                    <span className={styles.summary}>{e.summary}</span>
                    <code>{e.path}</code>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
