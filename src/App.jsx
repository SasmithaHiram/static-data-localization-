import React from "react";
import { useTranslation } from "react-i18next";

function App() {
  const { t, i18n } = useTranslation();

  const switchLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>{t("welcome.title")}</h1>
      <p>{t("welcome.message")}</p>

      <button onClick={() => switchLanguage("en")}>English</button>
      <button onClick={() => switchLanguage("si")} style={{ marginLeft: 10 }}>
        Sinhala
      </button>
      <button onClick={() => switchLanguage("ge")} style={{ marginLeft: 10 }}>
        German
      </button>
    </div>
  );
}

export default App;
