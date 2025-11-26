import React, { useEffect, useState } from "react";
import { Spinner } from "@nextui-org/spinner";

const TextFileReader = ({ pdfUrl }: { pdfUrl: string }) => {
  const [load, setload] = useState(true);
  const [text, setText] = useState("");

  useEffect(() => {
    setload(true);
    fetch(pdfUrl) // Remplacez par l'URL de votre fichier distant
      .then((response) => response.text())
      .then((data) => setText(data))
      .catch((error) =>
        console.error("Erreur lors de la lecture du fichier:", error)
      )
      .finally(() => setload(false));
  }, []);

  if (load) {
    return (
      <div
        className=" flex justify-center items-center "
        style={{ height: "750px" }}
      >
        <Spinner size="lg" color="default" />
      </div>
    );
  }

  return (
    <div className=" overflow-y-scroll " style={{ height: "750px" }}>
      <pre>{text}</pre>
    </div>
  );
};

export default TextFileReader;
