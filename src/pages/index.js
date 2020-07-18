import App from "./App";
import * as Sentry from "@sentry/react";
import { Integrations } from "@sentry/apm";

Sentry.init({
  dsn:
    "https://e368c7434e044f1ab6a2f3ea9c993264@o422183.ingest.sentry.io/5345209",
  release: "my-project-name@" + process.env.npm_package_version,
  integrations: [new Integrations.Tracing()],
  tracesSampleRate: 1.0,
});

export default () => {
  return <App />;
};
