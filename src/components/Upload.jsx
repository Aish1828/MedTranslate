import { useState } from "react";
import { FaCloudUploadAlt, FaFilePdf, FaImage } from "react-icons/fa";
import { supabase } from "../supabaseClient";

function Upload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    setUploading(true);

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("medical-reports")
      .upload(fileName, file);

    setUploading(false);

    if (error) {
      console.log(error);
      alert("Upload failed!");
      return;
    }

    alert("Report uploaded successfully!");
    setFile(null);
  };

  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-8">
        <h2 className="text-5xl font-bold text-center mb-16 text-gray-800">
          Upload Medical Report
        </h2>

        <div className="bg-white rounded-[50px] shadow-2xl p-16">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-4 border-dashed border-blue-300 rounded-[40px] p-20 text-center hover:bg-blue-50 transition"
          >
            <FaCloudUploadAlt
              size={100}
              className="mx-auto text-blue-600 mb-8"
            />

            <h3 className="text-3xl font-bold mb-4">
              Drag & Drop Your Report
            </h3>

            <p className="text-gray-500 text-lg mb-8">
              PDF, JPG, JPEG, PNG
            </p>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="text-lg"
            />

            {file && (
              <div className="mt-10 bg-slate-100 rounded-3xl p-8 flex items-center gap-5">
                {file.type === "application/pdf" ? (
                  <FaFilePdf size={50} className="text-red-600" />
                ) : (
                  <FaImage size={50} className="text-blue-600" />
                )}

                <div className="text-left">
                  <h4 className="text-xl font-bold">{file.name}</h4>

                  <p className="text-gray-500">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={uploading}
              className="mt-10 w-full h-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-2xl font-bold rounded-3xl hover:scale-105 transition disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Report"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Upload;