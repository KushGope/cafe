import React, { useEffect, useState } from "react";
import { getImageUrl, API_ENDPOINTS } from "../../../api/endpoints";

import { fetchClient } from "../../../api/fetchClient";

export const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch menu items
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await fetchClient(API_ENDPOINTS.CUSTOMERS.BASE);

      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
      setMessage(error.message || "Failed to load menu items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const selectedProduct = products.find(
    (product) => String(product.id) === selectedId,
  );

  // Select image
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setMessage("");
  };

  // Upload image
  const handleUpload = async () => {
    if (!selectedId || !file) {
      setMessage("Please select a menu item and image.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      const formData = new FormData();
      formData.append("file", file);

      await fetchClient(API_ENDPOINTS.ADMIN.UPLOAD_MENU_IMAGE(selectedId), {
        method: "PUT",
        body: formData,
      });

      setMessage("Image uploaded successfully!");

      setFile(null);
      setPreview("");

      // Refresh menu
      await fetchProducts();
    } catch (error) {
      console.error("Image upload failed:", error);
      setMessage(error.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Products Management
        </h2>

        <p className="mt-1 text-sm text-text-muted">
          Upload or update images for existing menu items.
        </p>
      </div>

      <div className="space-y-5 rounded-card border border-border bg-surface p-5 shadow-card">
        {/* Menu Selection */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Select Menu Item
          </label>

          <select
            value={selectedId}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setFile(null);
              setPreview("");
              setMessage("");
            }}
            disabled={loading}
            className="w-full rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          >
            <option value="">
              {loading ? "Loading menu..." : "Choose menu item"}
            </option>

            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} - ₹{product.price}
              </option>
            ))}
          </select>
        </div>

        {/* Current Image */}
        {selectedProduct && (
          <div>
            <p className="mb-2 text-sm font-semibold text-foreground">
              Current Image
            </p>

            <img
              src={getImageUrl(selectedProduct.imageUrl)}
              alt={selectedProduct.name}
              className="h-44 w-full rounded-lg border border-border object-cover sm:w-64"
            />
          </div>
        )}

        {/* Image Upload */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Choose New Image
          </label>

          <input
            type="file"
            accept="image/*"
            disabled={!selectedId || uploading}
            onChange={handleFileChange}
            className="w-full rounded-lg border border-border p-3 text-sm"
          />
        </div>

        {/* Preview */}
        {preview && (
          <div>
            <p className="mb-2 text-sm font-semibold text-foreground">
              Image Preview
            </p>

            <img
              src={preview}
              alt="Preview"
              className="h-44 w-full rounded-lg border border-border object-cover sm:w-64"
            />
          </div>
        )}

        {/* Message */}
        {message && (
          <p className="text-sm font-medium text-primary">{message}</p>
        )}

        {/* Upload */}
        <button
          onClick={handleUpload}
          disabled={!selectedId || !file || uploading}
          className="w-full rounded-button bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>
    </div>
  );
};
