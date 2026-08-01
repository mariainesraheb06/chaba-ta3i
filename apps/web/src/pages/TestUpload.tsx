// apps/web/src/pages/TestUpload.tsx
import { useState } from "react";
import { uploadImage } from "../lib/uploadImage";

function TestUpload() {
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadImage(file);
      setImageUrl(url);
    } catch (err) {
      console.log("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Test Upload</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {uploading && <p>Uploading...</p>}
      {imageUrl && (
        <div className="mt-4">
          <p className="text-sm text-gray-500 break-all">{imageUrl}</p>
          <img src={imageUrl} alt="uploaded" className="mt-2 rounded-lg max-w-full" />
        </div>
      )}
    </div>
  );
}

export default TestUpload;