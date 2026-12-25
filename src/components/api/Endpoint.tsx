import Link from "@docusaurus/Link";
import { IconCheck, IconCopy, IconKey } from "@tabler/icons-react";
import CodeBlock from "@theme/CodeBlock";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import React, { useState } from "react";
import styles from "./api.module.css";

const API = "https://api.boxmineworld.com";

interface Field {
  name: string;
  type: string;
  required: boolean;
  in?: string;
}

interface Props {
  method: string;
  path: string;
  scope?: string;
  params: Field[];
  fields: Field[];
  body?: unknown;
  status: number;
  response: unknown;
}

const python = (value: unknown): string => {
  if (Array.isArray(value)) return `[${value.map(python).join(", ")}]`;
  if (value && typeof value === "object") {
    return `{${Object.entries(value)
      .map(([k, v]) => `${JSON.stringify(k)}: ${python(v)}`)
      .join(", ")}}`;
  }
  if (value === null) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  return JSON.stringify(value);
};

/** The same request in the three languages the guides use. */
function snippets({ method, path, params, body }: Props) {
  const query = params.filter((p) => p.in === "query" && p.required);
  const url =
    API +
    path.replace(/\{(\w+)\}/g, (_, name) => (name === "id" ? "ID" : name.toUpperCase())) +
    (query.length ? `?${query.map((q) => `${q.name}=VALOR`).join("&")}` : "");
  const verb = method.toUpperCase();
  const json = body === undefined ? null : JSON.stringify(body, null, 2);
  return {
    curl: [
      `curl ${verb === "GET" ? "" : `-X ${verb} `}"${url}"`,
      `  -H "Authorization: Bearer $BOXMINE_KEY"`,
      ...(json
        ? [`  -H "Content-Type: application/json"`, `  -d '${json.replace(/'/g, "'\\''")}'`]
        : []),
    ].join(" \\\n"),
    js: `const res = await fetch("${url}", {
${verb === "GET" ? "" : `  method: "${verb}",\n`}  headers: {
    Authorization: \`Bearer \${process.env.BOXMINE_KEY}\`,${json ? '\n    "Content-Type": "application/json",' : ""}
  },${json ? `\n  body: JSON.stringify(${json.replace(/\n/g, "\n  ")}),` : ""}
});
console.log(res.status, await res.json());`,
    python: `import os, requests

res = requests.${method}(
    "${url}",
    headers={"Authorization": f"Bearer {os.environ['BOXMINE_KEY']}"},${body === undefined ? "" : `\n    json=${python(body)},`}
)
print(res.status_code, res.json())`,
  };
}

export function Method({ method }: { method: string }) {
  return <span className={`${styles.method} ${styles[method]}`}>{method.toUpperCase()}</span>;
}

function Fields({ title, fields }: { title: string; fields: Field[] }) {
  if (!fields.length) return null;
  return (
    <div className={styles.fields}>
      <p className={styles.fieldsTitle}>{title}</p>
      <dl>
        {fields.map((field) => (
          <div key={field.name}>
            <dt>
              <code>{field.name}</code>
            </dt>
            <dd>
              <span className={styles.type}>{field.type}</span>
              {!field.required && <span className={styles.optional}>opcional</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Endpoint(props: Props) {
  const { method, path, scope, params, fields, status, response } = props;
  const [copied, setCopied] = useState(false);
  const code = snippets(props);
  const copy = async () => {
    await navigator.clipboard.writeText(API + path);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className={styles.endpoint}>
      <div className={styles.bar}>
        <Method method={method} />
        <code className={styles.path}>
          {path.split(/(\{\w+\})/).map((part, i) =>
            part.startsWith("{") ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a path never move
              <em key={i}>{part}</em>
            ) : (
              part
            ),
          )}
        </code>
        <button type="button" className={styles.copy} onClick={copy} aria-label="Copiar la dirección">
          {copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
        </button>
      </div>
      <p className={styles.scope}>
        <IconKey size={16} aria-hidden />
        {scope ? (
          <span>
            Permiso: <Link to="/docs/api/permisos">{scope}</Link>
          </span>
        ) : (
          <span>Vale cualquier clave</span>
        )}
      </p>
      <Fields title="En la dirección" fields={params.filter((p) => p.in === "path")} />
      <Fields title="Parámetros de consulta" fields={params.filter((p) => p.in === "query")} />
      <Fields title="Cuerpo JSON" fields={fields} />
      <Tabs groupId="lenguaje" queryString={false}>
        <TabItem value="curl" label="curl">
          <CodeBlock language="bash">{code.curl}</CodeBlock>
        </TabItem>
        <TabItem value="js" label="JavaScript">
          <CodeBlock language="js">{code.js}</CodeBlock>
        </TabItem>
        <TabItem value="python" label="Python">
          <CodeBlock language="python">{code.python}</CodeBlock>
        </TabItem>
      </Tabs>
      <details className={styles.response}>
        <summary>Respuesta {status}</summary>
        <CodeBlock language="json">{JSON.stringify(response, null, 2)}</CodeBlock>
      </details>
    </div>
  );
}
