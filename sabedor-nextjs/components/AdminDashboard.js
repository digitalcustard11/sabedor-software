"use client";

import { useState, useTransition, useId } from "react";
import Link from "next/link";

export default function AdminDashboard({
  initialDemos = [],
  initialContacts = [],
  initialImages = [],
  initialTab = "enquiries",
  dbError = null,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [demos, setDemos] = useState(initialDemos);
  const [contacts, setContacts] = useState(initialContacts);
  const [images, setImages] = useState(initialImages);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error', text: string }

  // Gallery Add Form State
  const [addMode, setAddMode] = useState("upload"); // 'upload' | 'url'
  const [fileToUpload, setFileToUpload] = useState(null);
  const [filePreview, setFilePreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageTitle, setImageTitle] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [imageOrder, setImageOrder] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputId = useId();

  // Gallery Edit State
  const [editingImage, setEditingImage] = useState(null); // image object being edited

  // Full Message Modal State for Contact Messages
  const [viewMessage, setViewMessage] = useState(null);

  // Lightbox Preview for Images
  const [previewModalImg, setPreviewModalImg] = useState(null);

  const [, startTransition] = useTransition();

  const showFeedback = (text, type = "success") => {
    setFeedback({ text, type });
    setTimeout(() => {
      setFeedback(null);
    }, 4500);
  };

  const refreshGallery = async () => {
    try {
      const res = await fetch("/api/admin/gallery");
      const data = await res.json();
      if (data.ok) {
        setImages(data.images);
      }
    } catch (err) {
      console.error("Failed to refresh gallery:", err);
    }
  };

  const refreshEnquiries = async () => {
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json();
      if (data.ok) {
        setDemos(data.demos || []);
        setContacts(data.contacts || []);
      }
    } catch (err) {
      console.error("Failed to refresh enquiries:", err);
    }
  };

  // Handle local file selection
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        showFeedback("Please select a valid image file (PNG, JPG, WebP, etc.)", "error");
        return;
      }
      setFileToUpload(file);
      const url = URL.createObjectURL(file);
      setFilePreview(url);
    }
  };

  // Handle Drag & Drop
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setFileToUpload(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  // Submit New Image to Gallery
  const handleAddImage = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let finalSrc = imageUrl.trim();

      if (addMode === "upload") {
        if (!fileToUpload) {
          showFeedback("Please select an image file to upload.", "error");
          setIsSubmitting(false);
          return;
        }

        const formData = new FormData();
        formData.append("file", fileToUpload);

        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadRes.json();

        if (!uploadData.ok) {
          throw new Error(uploadData.error || "Failed to upload image file.");
        }
        finalSrc = uploadData.src;
      } else {
        if (!finalSrc) {
          showFeedback("Please enter an image URL or file path.", "error");
          setIsSubmitting(false);
          return;
        }
      }

      // Next compute order
      const nextOrder =
        imageOrder !== ""
          ? Number(imageOrder)
          : images.length > 0
          ? Math.max(...images.map((i) => i.order || 0)) + 1
          : 1;

      // Create Gallery Image in DB
      const createRes = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          src: finalSrc,
          title: imageTitle.trim(),
          alt: imageAlt.trim() || imageTitle.trim() || "Sabedor Software India",
          order: nextOrder,
        }),
      });

      const createData = await createRes.json();
      if (!createData.ok) {
        throw new Error(createData.error || "Failed to save image to gallery.");
      }

      showFeedback("Image added to gallery successfully!");
      // Reset form
      setFileToUpload(null);
      setFilePreview("");
      setImageUrl("");
      setImageTitle("");
      setImageAlt("");
      setImageOrder("");

      // Refresh list
      await refreshGallery();
    } catch (err) {
      showFeedback(err.message || "Something went wrong.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Save updates to existing image
  const handleUpdateImage = async (e) => {
    e.preventDefault();
    if (!editingImage) return;

    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingImage._id,
          src: editingImage.src,
          title: editingImage.title,
          alt: editingImage.alt,
          order: Number(editingImage.order) || 0,
        }),
      });

      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Failed to update image.");

      showFeedback("Image details updated successfully!");
      setEditingImage(null);
      await refreshGallery();
    } catch (err) {
      showFeedback(err.message, "error");
    }
  };

  // Delete image
  const handleDeleteImage = async (img) => {
    const label = img.title || img.alt || "this image";
    if (!window.confirm(`Are you sure you want to delete "${label}" from the gallery?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/gallery?id=${img._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Failed to delete image.");

      showFeedback("Image deleted from gallery.");
      startTransition(() => {
        setImages((prev) => prev.filter((item) => item._id !== img._id));
      });
    } catch (err) {
      showFeedback(err.message, "error");
    }
  };

  // Quick reorder image (step: -1 to move up in priority, +1 to move down)
  const handleReorder = async (img, step) => {
    const newOrder = (img.order || 0) + step;
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: img._id,
          order: newOrder,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        await refreshGallery();
      }
    } catch (err) {
      console.error("Reorder failed:", err);
    }
  };

  // Delete enquiry (demo or contact)
  const handleDeleteEnquiry = async (type, id, name) => {
    if (!window.confirm(`Delete enquiry from ${name || "this user"}?`)) return;

    try {
      const res = await fetch(`/api/admin/enquiries?type=${type}&id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Failed to delete enquiry.");

      showFeedback("Enquiry deleted successfully.");
      if (type === "demo") {
        setDemos((prev) => prev.filter((d) => d._id !== id));
      } else {
        setContacts((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (err) {
      showFeedback(err.message, "error");
    }
  };

  const fmtDate = (d) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return String(d);
    }
  };

  // Filtered lists based on search
  const q = search.toLowerCase().trim();
  const filteredDemos = demos.filter(
    (d) =>
      !q ||
      d.name?.toLowerCase().includes(q) ||
      d.email?.toLowerCase().includes(q) ||
      d.mobile?.includes(q) ||
      d.subject?.toLowerCase().includes(q)
  );

  const filteredContacts = contacts.filter(
    (c) =>
      !q ||
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.subject?.toLowerCase().includes(q) ||
      c.message?.toLowerCase().includes(q)
  );

  const filteredImages = images.filter(
    (img) =>
      !q ||
      img.title?.toLowerCase().includes(q) ||
      img.alt?.toLowerCase().includes(q) ||
      img.src?.toLowerCase().includes(q)
  );

  return (
    <div className="admin-container">
      {/* Top Banner & Navigation */}
      <div className="admin-header">
        <div className="wrap admin-header-inner">
          <div>
            <div className="admin-badge">Admin Control Center</div>
            <h1 className="admin-title">Sabedor Management Portal</h1>
          </div>
          <div className="admin-header-actions">
            <Link href="/" target="_blank" className="admin-link-btn" title="Open main website in new tab">
              🌐 View Website ↗
            </Link>
            <Link href="/gallery" target="_blank" className="admin-link-btn" title="Open public gallery">
              🖼️ Public Gallery ↗
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap admin-main-content">
        {/* Feedback Alert Toast */}
        {feedback && (
          <div className={`admin-alert ${feedback.type === "error" ? "admin-alert-error" : "admin-alert-success"}`}>
            <span>{feedback.type === "error" ? "⚠️" : "✅"}</span>
            <span>{feedback.text}</span>
            <button className="admin-alert-close" onClick={() => setFeedback(null)}>
              ×
            </button>
          </div>
        )}

        {/* Database Error Banner if any */}
        {dbError && (
          <div className="admin-alert admin-alert-error">
            <span>⚠️</span>
            <div>
              <strong>Database Connection Warning:</strong> {dbError}
              <p style={{ margin: "4px 0 0", fontSize: "0.85rem" }}>
                Make sure MongoDB is accessible and network/IP settings are enabled.
              </p>
            </div>
          </div>
        )}

        {/* Overview Stats */}
        <div className="admin-stats-row">
          <div className="admin-stat-card" onClick={() => setActiveTab("enquiries")}>
            <div className="admin-stat-num">{demos.length + contacts.length}</div>
            <div className="admin-stat-label">Total Enquiries</div>
          </div>
          <div className="admin-stat-card" onClick={() => setActiveTab("enquiries")}>
            <div className="admin-stat-num">{demos.length}</div>
            <div className="admin-stat-label">Demo Requests</div>
          </div>
          <div className="admin-stat-card" onClick={() => setActiveTab("enquiries")}>
            <div className="admin-stat-num">{contacts.length}</div>
            <div className="admin-stat-label">Contact Messages</div>
          </div>
          <div className="admin-stat-card highlight" onClick={() => setActiveTab("gallery")}>
            <div className="admin-stat-num">{images.length}</div>
            <div className="admin-stat-label">Gallery Images</div>
          </div>
        </div>

        {/* Main Tab Bar */}
        <div className="admin-tab-bar">
          <div className="admin-tabs">
            <button
              className={`admin-tab-btn ${activeTab === "gallery" ? "active" : ""}`}
              onClick={() => setActiveTab("gallery")}
            >
              🖼️ Gallery Control ({images.length})
            </button>
            <button
              className={`admin-tab-btn ${activeTab === "enquiries" ? "active" : ""}`}
              onClick={() => setActiveTab("enquiries")}
            >
              📊 Enquiries & Messages ({demos.length + contacts.length})
            </button>
          </div>

          <div className="admin-tab-actions">
            <input
              type="text"
              placeholder={activeTab === "gallery" ? "Search images by title or alt..." : "Search enquiries by name, email..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-search-input"
            />
            {activeTab === "gallery" ? (
              <button onClick={refreshGallery} className="admin-btn-secondary" title="Refresh gallery list">
                🔄 Refresh
              </button>
            ) : (
              <button onClick={refreshEnquiries} className="admin-btn-secondary" title="Refresh enquiries list">
                🔄 Refresh
              </button>
            )}
          </div>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: GALLERY CONTROL */}
        {/* ======================================================== */}
        {activeTab === "gallery" && (
          <div className="admin-gallery-section">
            {/* Add Image Card */}
            <div className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Add New Image to Gallery</h2>
                  <p className="admin-card-desc">
                    Upload photos directly from your computer or provide an image link.
                  </p>
                </div>
                <div className="admin-pill-group">
                  <button
                    type="button"
                    className={`admin-pill ${addMode === "upload" ? "active" : ""}`}
                    onClick={() => setAddMode("upload")}
                  >
                    📁 Upload File
                  </button>
                  <button
                    type="button"
                    className={`admin-pill ${addMode === "url" ? "active" : ""}`}
                    onClick={() => setAddMode("url")}
                  >
                    🔗 Image URL / Path
                  </button>
                </div>
              </div>

              <form onSubmit={handleAddImage} className="admin-gallery-form">
                <div className="admin-form-grid">
                  {/* Image Source Input */}
                  <div className="admin-form-col-full">
                    {addMode === "upload" ? (
                      <div
                        className={`admin-dropzone ${filePreview ? "has-file" : ""}`}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDrop}
                      >
                        <input
                          type="file"
                          id={fileInputId}
                          accept="image/*"
                          onChange={handleFileChange}
                          style={{ display: "none" }}
                        />
                        {filePreview ? (
                          <div className="admin-dropzone-preview">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={filePreview} alt="Preview" className="admin-dropzone-img" />
                            <div className="admin-dropzone-info">
                              <strong>{fileToUpload?.name}</strong>
                              <span>{(fileToUpload?.size / 1024).toFixed(1)} KB</span>
                              <label htmlFor={fileInputId} className="admin-btn-sm admin-btn-secondary">
                                Choose Different Image
                              </label>
                            </div>
                          </div>
                        ) : (
                          <label htmlFor={fileInputId} className="admin-dropzone-prompt">
                            <span className="admin-dropzone-icon">📤</span>
                            <strong>Click or drag & drop image here</strong>
                            <span>Supports PNG, JPG, JPEG, WEBP, GIF (Up to 10MB)</span>
                          </label>
                        )}
                      </div>
                    ) : (
                      <div>
                        <label className="admin-label">Image URL or Local Path *</label>
                        <input
                          type="text"
                          placeholder="e.g. /images/gallery1.jpg or https://images.unsplash.com/..."
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="admin-input"
                          required={addMode === "url"}
                        />
                        {imageUrl && (
                          <div className="admin-url-preview">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imageUrl}
                              alt="URL Preview"
                              onError={(e) => (e.target.style.display = "none")}
                              onLoad={(e) => (e.target.style.display = "block")}
                            />
                            <span>Live preview of entered image</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <label className="admin-label">Image Title / Heading</label>
                    <input
                      type="text"
                      placeholder="e.g. Annual Student Seminar, Coding Lab"
                      value={imageTitle}
                      onChange={(e) => setImageTitle(e.target.value)}
                      className="admin-input"
                    />
                  </div>

                  {/* Display Order */}
                  <div>
                    <label className="admin-label">Display Order (Sorting)</label>
                    <input
                      type="number"
                      placeholder="e.g. 1 (Leave blank to add at the end)"
                      value={imageOrder}
                      onChange={(e) => setImageOrder(e.target.value)}
                      className="admin-input"
                    />
                  </div>

                  {/* Alt Text */}
                  <div className="admin-form-col-full">
                    <label className="admin-label">Alt Text / Description (for SEO & Accessibility)</label>
                    <input
                      type="text"
                      placeholder="e.g. Sabedor Software students working on Java project"
                      value={imageAlt}
                      onChange={(e) => setImageAlt(e.target.value)}
                      className="admin-input"
                    />
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button type="submit" disabled={isSubmitting} className="btn">
                    {isSubmitting ? "Uploading & Saving..." : "➕ Add to Gallery"}
                  </button>
                  {filePreview && (
                    <button
                      type="button"
                      className="admin-btn-secondary"
                      onClick={() => {
                        setFileToUpload(null);
                        setFilePreview("");
                      }}
                    >
                      Clear Selection
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Gallery Images Collection */}
            <div className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Manage Gallery Images ({filteredImages.length})</h2>
                  <p className="admin-card-desc">
                    Reorder, edit titles/alt text, or delete images. Changes reflect live on the website.
                  </p>
                </div>
              </div>

              {filteredImages.length === 0 ? (
                <div className="admin-empty-state">
                  <div className="admin-empty-icon">🖼️</div>
                  <h3>No images found</h3>
                  <p>
                    {search
                      ? "No images match your search query."
                      : "The gallery is empty. Upload your first photo using the form above."}
                  </p>
                </div>
              ) : (
                <div className="admin-gallery-grid">
                  {filteredImages.map((img) => (
                    <div key={img._id} className="admin-gallery-item">
                      <div className="admin-gallery-thumb-wrap">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt || "Gallery Image"}
                          className="admin-gallery-thumb"
                          onClick={() => setPreviewModalImg(img)}
                          title="Click to view full image"
                        />
                        <div className="admin-order-badge">#{img.order ?? 0}</div>
                      </div>

                      <div className="admin-gallery-meta">
                        <div className="admin-gallery-title" title={img.title || "No Title"}>
                          {img.title || <span className="admin-muted-text">Untitled Image</span>}
                        </div>
                        <div className="admin-gallery-alt" title={img.alt}>
                          {img.alt || "Sabedor Software India"}
                        </div>
                        <div className="admin-gallery-src" title={img.src}>
                          <code>{img.src}</code>
                        </div>

                        <div className="admin-gallery-actions">
                          {/* Reordering */}
                          <div className="admin-btn-group">
                            <button
                              type="button"
                              className="admin-action-btn"
                              onClick={() => handleReorder(img, -1)}
                              title="Move forward / lower number"
                            >
                              ⬆️
                            </button>
                            <button
                              type="button"
                              className="admin-action-btn"
                              onClick={() => handleReorder(img, 1)}
                              title="Move back / higher number"
                            >
                              ⬇️
                            </button>
                          </div>

                          <div className="admin-btn-group">
                            <button
                              type="button"
                              className="admin-btn-sm admin-btn-secondary"
                              onClick={() => setEditingImage({ ...img })}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              type="button"
                              className="admin-btn-sm admin-btn-danger"
                              onClick={() => handleDeleteImage(img)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: ENQUIRIES & MESSAGES */}
        {/* ======================================================== */}
        {activeTab === "enquiries" && (
          <div className="admin-enquiries-section">
            {/* Demo Requests */}
            <div className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Free Demo Requests ({filteredDemos.length})</h2>
                  <p className="admin-card-desc">Submitted via the &quot;Book a free demo&quot; popup on courses.</p>
                </div>
              </div>

              {filteredDemos.length === 0 ? (
                <div className="admin-empty-state">
                  <div className="admin-empty-icon">📅</div>
                  <h3>No demo requests found</h3>
                  <p>{search ? "No requests match your search criteria." : "No demo requests received yet."}</p>
                </div>
              ) : (
                <div className="scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Subject / Course</th>
                        <th>Preferred Time</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDemos.map((d) => (
                        <tr key={String(d._id)}>
                          <td style={{ whiteSpace: "nowrap" }}>{fmtDate(d.createdAt)}</td>
                          <td>
                            <strong>{d.name}</strong>
                          </td>
                          <td>
                            <a href={`tel:${d.mobile}`} className="admin-contact-link">
                              📞 {d.mobile}
                            </a>
                          </td>
                          <td>
                            <a href={`mailto:${d.email}`} className="admin-contact-link">
                              ✉️ {d.email}
                            </a>
                          </td>
                          <td>{d.subject || "—"}</td>
                          <td>
                            <span className="admin-tag">{d.preferredTime || "Any time"}</span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="admin-btn-sm admin-btn-danger"
                              onClick={() => handleDeleteEnquiry("demo", d._id, d.name)}
                              title="Delete request"
                            >
                              🗑️ Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Contact Messages */}
            <div className="admin-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Contact Form Messages ({filteredContacts.length})</h2>
                  <p className="admin-card-desc">Submitted through the contact page form.</p>
                </div>
              </div>

              {filteredContacts.length === 0 ? (
                <div className="admin-empty-state">
                  <div className="admin-empty-icon">💬</div>
                  <h3>No contact messages found</h3>
                  <p>{search ? "No messages match your search criteria." : "No contact messages received yet."}</p>
                </div>
              ) : (
                <div className="scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Message Preview</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredContacts.map((c) => (
                        <tr key={String(c._id)}>
                          <td style={{ whiteSpace: "nowrap" }}>{fmtDate(c.createdAt)}</td>
                          <td>
                            <strong>{c.name}</strong>
                          </td>
                          <td>
                            <a href={`mailto:${c.email}`} className="admin-contact-link">
                              ✉️ {c.email}
                            </a>
                          </td>
                          <td>{c.subject || "General Inquiry"}</td>
                          <td style={{ maxWidth: "340px" }}>
                            <div className="admin-msg-preview">{c.message}</div>
                            {c.message?.length > 80 && (
                              <button
                                type="button"
                                className="admin-link-inline"
                                onClick={() => setViewMessage(c)}
                              >
                                Read full message →
                              </button>
                            )}
                          </td>
                          <td>
                            <div className="admin-btn-group">
                              <button
                                type="button"
                                className="admin-btn-sm admin-btn-secondary"
                                onClick={() => setViewMessage(c)}
                              >
                                👁️ View
                              </button>
                              <button
                                type="button"
                                className="admin-btn-sm admin-btn-danger"
                                onClick={() => handleDeleteEnquiry("contact", c._id, c.name)}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* MODAL: EDIT GALLERY IMAGE */}
      {/* ======================================================== */}
      {editingImage && (
        <div className="admin-modal-backdrop" onClick={() => setEditingImage(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Edit Gallery Image</h3>
              <button className="close" onClick={() => setEditingImage(null)}>
                ×
              </button>
            </div>
            <form onSubmit={handleUpdateImage}>
              <div className="admin-modal-body">
                <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={editingImage.src}
                    alt={editingImage.alt}
                    style={{ maxHeight: "160px", maxWidth: "100%", borderRadius: "6px", objectFit: "contain" }}
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Image Source / Path</label>
                  <input
                    type="text"
                    value={editingImage.src || ""}
                    onChange={(e) => setEditingImage({ ...editingImage, src: e.target.value })}
                    className="admin-input"
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Title / Caption</label>
                  <input
                    type="text"
                    value={editingImage.title || ""}
                    onChange={(e) => setEditingImage({ ...editingImage, title: e.target.value })}
                    className="admin-input"
                    placeholder="e.g. Android Development Workshop"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Alt Text (Accessibility & SEO)</label>
                  <input
                    type="text"
                    value={editingImage.alt || ""}
                    onChange={(e) => setEditingImage({ ...editingImage, alt: e.target.value })}
                    className="admin-input"
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-label">Display Order</label>
                  <input
                    type="number"
                    value={editingImage.order ?? 0}
                    onChange={(e) => setEditingImage({ ...editingImage, order: e.target.value })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="admin-btn-secondary" onClick={() => setEditingImage(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: VIEW FULL CONTACT MESSAGE */}
      {/* ======================================================== */}
      {viewMessage && (
        <div className="admin-modal-backdrop" onClick={() => setViewMessage(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>Enquiry Details</h3>
              <button className="close" onClick={() => setViewMessage(null)}>
                ×
              </button>
            </div>
            <div className="admin-modal-body">
              <p>
                <strong>From:</strong> {viewMessage.name} &lt;{viewMessage.email}&gt;
              </p>
              <p>
                <strong>Date:</strong> {fmtDate(viewMessage.createdAt)}
              </p>
              <p>
                <strong>Subject:</strong> {viewMessage.subject || "No subject"}
              </p>
              <div style={{ marginTop: "1rem" }}>
                <strong>Message:</strong>
                <div className="admin-message-full-box">{viewMessage.message}</div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <a href={`mailto:${viewMessage.email}`} className="btn">
                ✉️ Reply via Email
              </a>
              <button type="button" className="admin-btn-secondary" onClick={() => setViewMessage(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: IMAGE LIGHTBOX PREVIEW */}
      {/* ======================================================== */}
      {previewModalImg && (
        <div className="admin-modal-backdrop" onClick={() => setPreviewModalImg(null)}>
          <div className="admin-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button className="close admin-lightbox-close" onClick={() => setPreviewModalImg(null)}>
              ×
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewModalImg.src} alt={previewModalImg.alt} className="admin-lightbox-img" />
            <div className="admin-lightbox-caption">
              <strong>{previewModalImg.title || previewModalImg.alt}</strong>
              <span>Source: {previewModalImg.src}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
