import App from "./App";
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn:
    "https://e368c7434e044f1ab6a2f3ea9c993264@o422183.ingest.sentry.io/5345209",
});

export default () => {
  return <App />;
};
