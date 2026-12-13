import Head from "next/head";

import * as Sentry from "@sentry/react";
import { Integrations } from "@sentry/apm";

Sentry.init({
  dsn:
    "https://e368c7434e044f1ab6a2f3ea9c993264@o422183.ingest.sentry.io/5345209",
  release: "my-project-name@" + process.env.npm_package_version,
  integrations: [new Integrations.Tracing()],
  tracesSampleRate: 1.0,
});

export default function Portfolio() {
  const title = "Majid Darvishnejad — Software Engineer";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Take a bicycle ride through Majid Darvishnejad’s work, open-source projects and journey into forward-deployed engineering." />
      </Head>
      <iframe
        title={title}
        src="/ride.html"
        style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
      />
    </>
  );
}
