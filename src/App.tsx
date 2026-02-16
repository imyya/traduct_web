import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import "./App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  //const [translatedText, setTranslatedText] = useState("");
  const url = import.meta.env.VITE_BACKEND_URL;

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    console.log("the input", JSON.stringify({ text: inputText }));
    try {
      const resp = await fetch(`${url}/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: inputText,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        setTranslatedText(data['translated_text'])
        console.log("the resp", data);
      }
    } catch (e) {
      console.log("error", e);
    } finally {
      setIsLoading(false);
    }
    // setTimeout(() => {
    //   // Réponse statique pour le moment
    //   setTranslatedText(`Traduction de: "${inputText}"`);
    //   setIsLoading(false);
    // }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleTranslate();
    }
  };

  const handleClear = () => {
    setInputText("");
    setTranslatedText("");
  };

  return (
    <div className="min-h-screen   flex items-center justify-center p-4 rounded-md">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-yellow-600 mb-4 shadow-lg">
            <span className="text-4xl">🌍</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-red-500 bg-clip-text text-transparent">
            Traducteur
          </h1>
          <p className="text-gray-500 mt-2">
            Traduisez vos textes instantanément
          </p>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8 space-y-8">
            {/* Input Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Texte à traduire
                </label>
                <span className="text-xs text-gray-400">
                  {inputText.length} caractères
                </span>
              </div>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Entrez un mot ou une phrase..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="h-14 text-lg px-5 pr-12 border-2 border-red-200 focus:border-orange-500 rounded-xl transition-all duration-200 bg-white"
                />
                {inputText && (
                  <button
                    onClick={handleClear}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400 hover:text-red-600 transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Translate Button */}
            <div className="flex justify-center">
              <Button
                onClick={handleTranslate}
                disabled={isLoading || !inputText.trim()}
                className="h-12 px-10 text-lg font-semibold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-700 hover:to-yello-800 cursor-pointer  rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Traduction...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Traduire
                    <span>→</span>
                  </span>
                )}
              </Button>
            </div>

            {/* Output Section */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                Traduction
              </label>
              <div
                className={`min-h-[120px] p-6 rounded-xl border-2 transition-all duration-300 ${
                  translatedText
                    ? "border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                {translatedText ? (
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {translatedText}
                  </p>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-400 italic flex items-center gap-2">
                      <span className="text-2xl">💬</span>
                      La traduction apparaîtra ici...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Appuyez sur Entrée pour traduire rapidement
        </p>
      </div>
    </div>
  );
}

export default App;
