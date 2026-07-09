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

function Analysis() {
  const [review, setReview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalysis = async () => {
    if (review.trim() === "") {
      alert("Masukkan ulasan terlebih dahulu!");
      return;
    }

    setLoading(true);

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

      let sentiment = "";
      let color = "";
      let bg = "";
      let icon = null;

      if (data.prediction === "positif") {
        sentiment = "POSITIF";
        color = "text-green-500";
        bg = "bg-green-100";
        icon = <FaSmileBeam size={45} />;
      } else if (data.prediction === "negatif") {
        sentiment = "NEGATIF";
        color = "text-red-500";
        bg = "bg-red-100";
        icon = <FaFrown size={45} />;
      } else {
        sentiment = "NETRAL";
        color = "text-yellow-500";
        bg = "bg-yellow-100";
        icon = <FaMeh size={45} />;
      }

      setResult({
        sentiment,
        color,
        bg,
        icon,
      });
    } catch (error) {
      console.log(error);
      alert("Backend belum berjalan.");
    }

    setLoading(false);
  };

  return (
    <section
      id="analysis"
      className="
      min-h-screen
      pt-32
      bg-gradient-to-b
      from-[#F8FAFC]
      via-[#D4DFED]
      to-[#B0C4DE]
      relative
      overflow-hidden
      "
    >
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#4874AD]/20 blur-[180px] -top-52 -left-52"></div>

      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#688EC0]/20 blur-[180px] bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative">

        {/* HEADER */}

        <div className="text-center">

          <span className="px-6 py-2 rounded-full bg-white/40 backdrop-blur-xl border border-white text-[#4874AD] font-semibold">
            AI SENTIMENT ANALYSIS
          </span>

          <h1 className="text-6xl font-black mt-8 text-[#1F3555]">
            Analisis Sentimen Hotel
          </h1>

          <p className="mt-6 text-xl text-slate-700 max-w-3xl mx-auto leading-9">
            Masukkan ulasan hotel, kemudian model IndoBERT akan memprediksi
            sentimen secara otomatis.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-20">

          {/* INPUT */}

          <div className="bg-white/30 backdrop-blur-xl rounded-[35px] border border-white shadow-xl p-10">

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-[#4874AD] flex items-center justify-center text-white">
                <FaRobot size={28}/>
              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#1F3555]">
                  Input Review
                </h2>

                <p className="text-slate-600">
                  Contoh review pelanggan hotel
                </p>

              </div>

            </div>

            <textarea
              rows={10}
              value={review}
              onChange={(e)=>setReview(e.target.value)}
              placeholder="Contoh : Hotel sangat nyaman, bersih, pelayanan ramah..."
              className="
              mt-8
              w-full
              rounded-2xl
              p-6
              resize-none
              outline-none
              border
              border-[#D4DFED]
              bg-white/80
              focus:border-[#4874AD]
              "
            />

            <button
              onClick={handleAnalysis}
              disabled={loading}
              className="
              mt-8
              w-full
              py-4
              rounded-2xl
              bg-[#4874AD]
              text-white
              text-lg
              font-bold
              flex
              justify-center
              items-center
              gap-3
              hover:bg-[#688EC0]
              duration-300
              "
            >

              <FaPaperPlane />

              {loading ? "Menganalisis..." : "Analisis Sekarang"}

            </button>

          </div>

          {/* HASIL */}

          <div className="bg-white/30 backdrop-blur-xl rounded-[35px] border border-white shadow-xl p-10">

            <h2 className="text-3xl font-bold text-[#1F3555] flex items-center gap-3">

              <FaBrain className="text-[#4874AD]" />

              Hasil Prediksi

            </h2>

            {!result ? (

              <div className="h-[420px] flex flex-col justify-center items-center">

                <FaChartLine
                  size={80}
                  className="text-[#4874AD] animate-pulse"
                />

                <h3 className="mt-8 text-2xl font-bold">
                  Belum Ada Prediksi
                </h3>

                <p className="mt-3 text-slate-600">
                  Masukkan review terlebih dahulu.
                </p>

              </div>

            ) : (

              <div className="text-center mt-10">

                <div
                  className={`
                  w-32
                  h-32
                  rounded-full
                  flex
                  justify-center
                  items-center
                  mx-auto
                  ${result.bg}
                  `}
                >

                  {result.icon}

                </div>

                <h1
                  className={`text-5xl font-black mt-10 ${result.color}`}
                >
                  {result.sentiment}
                </h1>

                <p className="mt-6 text-slate-600">
                  Hasil klasifikasi menggunakan model IndoBERT
                </p>

              </div>

            )}

          </div>

        </div>

        {/* INFO */}

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 border border-white">

            <FaBrain size={45} className="text-[#4874AD]" />

            <h3 className="text-2xl font-bold mt-5">
              Deep Learning IndoBERT
            </h3>

            <p className="mt-4 text-slate-700 leading-8">
              Model Transformer khusus Bahasa Indonesia yang telah di-fine tuning
              untuk klasifikasi sentimen ulasan hotel.
            </p>

          </div>

          <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 border border-white">

            <FaChartLine size={45} className="text-[#4874AD]" />

            <h3 className="text-2xl font-bold mt-5">
              Prediksi Realtime
            </h3>

            <p className="mt-4 text-slate-700 leading-8">
              Setiap ulasan diproses langsung oleh backend Flask menggunakan
              model IndoBERT.
            </p>

          </div>

          <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 border border-white">

            <FaRobot size={45} className="text-[#4874AD]" />

            <h3 className="text-2xl font-bold mt-5">
              AI Sentiment Analysis
            </h3>

            <p className="mt-4 text-slate-700 leading-8">
              Sistem mampu mengklasifikasikan ulasan menjadi Positif, Netral,
              maupun Negatif secara otomatis.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Analysis;