import { useState } from "react";
import {
  FaBrain,
  FaPaperPlane,
  FaSmileBeam,
  FaMeh,
  FaFrown,
  FaChartLine,
  FaRobot,
} from "react-icons/fa";

function AnalysisSection() {
  const [review, setReview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalysis = async () => {
    if (review.trim() === "") {
      alert("Masukkan ulasan terlebih dahulu!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: review,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Terjadi kesalahan");
      }

      setResult(data);
    } catch (err) {
      console.log(err);
      alert("Backend Flask belum berjalan atau terjadi error.");
    }

    setLoading(false);
  };

  return (
    <section
      id="analysis"
      className="py-32 bg-gradient-to-b from-[#F8FAFC] via-[#D4DFED] to-[#B0C4DE]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}

        <div className="text-center">
          <span className="px-6 py-2 rounded-full bg-white/40 border text-[#4874AD] font-semibold">
            AI SENTIMENT ANALYSIS
          </span>

          <h1 className="text-6xl font-black mt-8 text-[#1F3555]">
            Analisis Sentimen Hotel
          </h1>

          <p className="mt-6 text-xl text-slate-700">
            Masukkan ulasan hotel dan model Deep Learning IndoBERT akan
            memprediksi sentimen secara otomatis.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mt-20">
          {/* INPUT */}

          <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-10 shadow-xl border">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#4874AD] flex items-center justify-center text-white">
                <FaRobot size={30} />
              </div>

              <h2 className="text-3xl font-bold text-[#1F3555]">
                Input Review
              </h2>
            </div>

            <textarea
              rows={8}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Contoh : Hotel sangat bersih, pelayanan ramah, lokasi strategis."
              className="mt-8 w-full rounded-2xl p-5 border outline-none bg-white"
            />

            <button
              onClick={handleAnalysis}
              disabled={loading}
              className="mt-6 w-full py-4 rounded-xl bg-[#4874AD] text-white font-bold flex justify-center items-center gap-3 hover:bg-[#355d8d] duration-300"
            >
              <FaPaperPlane />

              {loading ? "Menganalisis..." : "Analisis Sekarang"}
            </button>
          </div>

          {/* HASIL */}

          <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-10 shadow-xl border">
            <h2 className="text-3xl font-bold flex items-center gap-3 text-[#1F3555]">
              <FaBrain />
              Hasil Prediksi
            </h2>

            {!result ? (
              <div className="h-96 flex flex-col items-center justify-center">
                <FaChartLine size={90} className="text-[#4874AD]" />

                <h3 className="text-2xl font-bold mt-5">
                  Belum Ada Prediksi
                </h3>

                <p className="text-slate-600 mt-2">
                  Masukkan ulasan untuk memulai analisis.
                </p>
              </div>
            ) : (
              <div className="text-center mt-10">
                {result.prediction === "positif" ? (
                  <FaSmileBeam
                    size={90}
                    className="mx-auto text-green-500"
                  />
                ) : result.prediction === "negatif" ? (
                  <FaFrown
                    size={90}
                    className="mx-auto text-red-500"
                  />
                ) : (
                  <FaMeh
                    size={90}
                    className="mx-auto text-yellow-500"
                  />
                )}

                <h1 className="text-5xl font-black mt-8 text-[#4874AD]">
                  {result.prediction.toUpperCase()}
                </h1>

                <p className="text-xl mt-5">
                  Confidence :
                  <span className="font-bold text-[#4874AD]">
                    {" "}
                    {result.confidence}%
                  </span>
                </p>

                {/* Progress */}

                <div className="mt-10 text-left space-y-5">
                  {/* Positif */}

                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Positif</span>

                      <span>{result.probabilities.positif}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full"
                        style={{
                          width: `${result.probabilities.positif}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Netral */}

                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Netral</span>

                      <span>{result.probabilities.netral}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-yellow-500 h-3 rounded-full"
                        style={{
                          width: `${result.probabilities.netral}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Negatif */}

                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Negatif</span>

                      <span>{result.probabilities.negatif}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-red-500 h-3 rounded-full"
                        style={{
                          width: `${result.probabilities.negatif}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Review */}

                <div className="mt-10 bg-white rounded-2xl p-5 text-left shadow">
                  <h3 className="font-bold text-[#1F3555] mb-3">
                    Review yang Dianalisis
                  </h3>

                  <p className="italic text-slate-700">
                    "{review}"
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnalysisSection;