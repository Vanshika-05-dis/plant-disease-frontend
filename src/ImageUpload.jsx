import { useState } from "react";

export default function ImageUpload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handlePredict = async () => {
    if (!image) return;

    setLoading(true);

    // 🔴 TEMP DUMMY RESULT (replace with API later)
    setTimeout(() => {
      setResult({
        disease: "Apple Scab",
        confidence: 92.4,
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* LEFT: Upload */}
      <div>
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          Upload Leaf Image
        </h2>

        <label className="border-2 border-dashed border-green-400 rounded-xl p-6 flex flex-col items-center cursor-pointer hover:bg-green-50 transition">
          <input type="file" className="hidden" onChange={handleImageChange} />
          <span className="text-gray-600">Click to upload image</span>
        </label>

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="mt-4 rounded-xl shadow-md max-h-64 object-cover"
          />
        )}

        <button
          onClick={handlePredict}
          className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
        >
          {loading ? "Analyzing..." : "🌱 Predict Disease"}
        </button>
      </div>

      {/* RIGHT: Result */}
      <div className="flex items-center justify-center">
        {!result && !loading && (
          <p className="text-gray-400 text-center">
            Prediction result will appear here
          </p>
        )}

        {loading && (
          <p className="text-green-600 font-semibold animate-pulse">
            AI is analyzing the leaf...
          </p>
        )}

        {result && (
          <div className="w-full bg-green-50 rounded-xl p-6 shadow-inner">
            <h3 className="text-xl font-bold text-green-700">
              🌿 {result.disease}
            </h3>

            <div className="mt-4">
              <span className="px-4 py-2 rounded-full text-white bg-green-600 font-semibold">
                Confidence: {result.confidence}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

