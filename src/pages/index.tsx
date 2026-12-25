import Layout from "@theme/Layout";
import React from "react";
import HomePage from "../components/HomePage";

export default function Home(): React.JSX.Element {
  return (
    <Layout description="Guías de BoxMine World y documentación de su API: controla tus servidores y tus MVPS desde tu código.">
      <HomePage />
    </Layout>
  );
}
