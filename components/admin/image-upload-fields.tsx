"use client";

import { useEffect, useId, useState } from "react";
import { RotateCcw, Trash2 } from "lucide-react";

type ImageUploadFieldsProps = {
  existingMainImage?: string;
  existingGalleryImages: string[];
  isPublished: boolean;
};

function ImagePreview({ src, alt }: { src: string; alt: string }) {
  // Blob URLs selected in the browser cannot be optimized by next/image.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} />;
}

export function ImageUploadFields({ existingMainImage, existingGalleryImages, isPublished }: ImageUploadFieldsProps) {
  const mainInputId = useId();
  const galleryInputId = useId();
  const [selectedMain, setSelectedMain] = useState<string>();
  const [selectedGallery, setSelectedGallery] = useState<string[]>([]);
  const [removeMain, setRemoveMain] = useState(false);
  const [removedGallery, setRemovedGallery] = useState<string[]>([]);
  const mainPreview = selectedMain || existingMainImage;
  const retainedGalleryImages = existingGalleryImages.filter((src) => !removedGallery.includes(src));
  const remainingGallerySlots = Math.max(0, 8 - retainedGalleryImages.length);

  useEffect(() => () => {
    if (selectedMain) URL.revokeObjectURL(selectedMain);
  }, [selectedMain]);

  useEffect(() => () => {
    selectedGallery.forEach((url) => URL.revokeObjectURL(url));
  }, [selectedGallery]);

  return <div className="image-upload-fields">
    <input type="hidden" name="currentImage" value={removeMain ? "" : existingMainImage ?? ""} />
    <input type="hidden" name="galleryRetentionMode" value="explicit" />
    {retainedGalleryImages.map((src) => <input key={src} type="hidden" name="retainedGalleryImages" value={src} />)}

    <div className="image-upload-field">
      <label className="field-label" htmlFor={mainInputId}>主图</label>
      <div className={`main-image-preview${mainPreview ? " has-image" : ""}${removeMain && !selectedMain ? " is-removed" : ""}`}>
        {mainPreview
          ? <ImagePreview src={mainPreview} alt={selectedMain ? "待保存的新主图" : "当前已保存的主图"} />
          : <span>尚未设置主图</span>}
        {mainPreview ? <span className="image-state">{selectedMain ? "待保存" : removeMain ? "待删除" : "已保存"}</span> : null}
        {existingMainImage && !selectedMain ? <button
          className={removeMain ? "image-undo" : "image-remove"}
          type="button"
          onClick={() => setRemoveMain((value) => !value)}
        >{removeMain ? <><RotateCcw size={13} />撤销</> : <><Trash2 size={13} />删除</>}</button> : null}
      </div>
      <input
        id={mainInputId}
        type="file"
        name="mainImage"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          setSelectedMain(file ? URL.createObjectURL(file) : undefined);
          if (file) setRemoveMain(true);
        }}
      />
      <small>{selectedMain
        ? "保存后将替换当前主图。"
        : removeMain
          ? isPublished ? "保存前请选择新主图，或将状态改为草稿。" : "保存后删除主图；可在保存前撤销。"
          : "JPG、PNG 或 WebP，单张不超过 10 MB。"}</small>
    </div>

    <div className="image-upload-field">
      <label className="field-label" htmlFor={galleryInputId}>相册图（最多 8 张）</label>
      {(existingGalleryImages.length > 0 || selectedGallery.length > 0) ? <div className="gallery-image-previews">
        {existingGalleryImages.map((src, index) => {
          const removed = removedGallery.includes(src);
          return <div className={`gallery-image-preview${removed ? " is-removed" : ""}`} key={src}>
            <ImagePreview src={src} alt={`当前已保存的相册图 ${index + 1}`} />
            <span className="image-state">{removed ? "待删除" : "已保存"}</span>
            <button
              className={removed ? "image-undo" : "image-remove"}
              type="button"
              aria-label={removed ? `撤销删除相册图 ${index + 1}` : `删除相册图 ${index + 1}`}
              onClick={() => setRemovedGallery((items) => removed ? items.filter((item) => item !== src) : [...items, src])}
            >{removed ? <RotateCcw size={13} /> : <Trash2 size={13} />}</button>
          </div>;
        })}
        {selectedGallery.map((src, index) => <div className="gallery-image-preview" key={src}>
          <ImagePreview src={src} alt={`待保存的相册图 ${index + 1}`} />
          <span className="image-state">待保存</span>
        </div>)}
      </div> : <div className="gallery-empty">尚未添加相册图</div>}
      <input
        id={galleryInputId}
        type="file"
        name="galleryImages"
        accept="image/jpeg,image/png,image/webp"
        multiple
        disabled={remainingGallerySlots === 0}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []).slice(0, remainingGallerySlots);
          setSelectedGallery(files.map((file) => URL.createObjectURL(file)));
        }}
      />
      <small>{removedGallery.length > 0
        ? `有 ${removedGallery.length} 张图片将在保存后删除。`
        : remainingGallerySlots > 0
          ? `还可添加 ${remainingGallerySlots} 张；选择后需点击保存。`
          : "相册已达到 8 张上限。"}</small>
    </div>
  </div>;
}
