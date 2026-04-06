import { Camera, Heart, RefreshCw } from "lucide-react";
import { useRef } from "react";

interface PolaroidCardProps {
  imageSrc?: string;
  uploadedSrc?: string;
  caption: string;
  index: number;
  onUpload?: (dataUrl: string) => void;
}

const ROTATIONS = [-2, 1.5, -1, 2.5, -3, 0.8, -1.8, 2.2];

const placeholderColors = [
  "oklch(0.84 0.030 68)",
  "oklch(0.80 0.028 75)",
  "oklch(0.82 0.025 60)",
  "oklch(0.78 0.032 80)",
];

export function PolaroidCard({
  imageSrc,
  uploadedSrc,
  caption,
  index,
  onUpload,
}: PolaroidCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const bgColor = placeholderColors[index % placeholderColors.length];
  const displaySrc = uploadedSrc ?? imageSrc;
  const hasImage = !!displaySrc;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string" && onUpload) {
        onUpload(result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  return (
    <div
      className="polaroid group"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition:
          "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease",
        cursor: "default",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "rotate(0deg) scale(1.04) translateY(-5px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 32px oklch(0.18 0.040 40 / 0.35), 0 2px 8px oklch(0.18 0.040 40 / 0.18)";
        (e.currentTarget as HTMLDivElement).style.zIndex = "10";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          `rotate(${rotation}deg)`;
        (e.currentTarget as HTMLDivElement).style.boxShadow = "";
        (e.currentTarget as HTMLDivElement).style.zIndex = "";
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
        aria-label={`Upload photo — ${caption}`}
      />

      <button
        type="button"
        style={{
          aspectRatio: "1/1",
          background: bgColor,
          cursor: "pointer",
          position: "relative",
          display: "block",
          padding: 0,
          border: "none",
          width: "100%",
          overflow: "hidden",
        }}
        onClick={() => fileInputRef.current?.click()}
        aria-label={
          hasImage ? `Replace photo — ${caption}` : `Add photo — ${caption}`
        }
        data-ocid={`moments.upload_button.${index + 1}`}
      >
        {hasImage ? (
          <img
            src={displaySrc}
            alt={caption}
            className="w-full h-full object-cover"
            loading="lazy"
            style={{
              filter: "sepia(20%) contrast(95%) brightness(98%)",
              display: "block",
            }}
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ background: bgColor, minHeight: "100px" }}
          >
            <Heart
              size={26}
              style={{ color: "oklch(0.55 0.065 70)", opacity: 0.5 }}
              fill="oklch(0.55 0.065 70)"
            />
          </div>
        )}

        {/* Upload overlay */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100"
          style={{
            background: "oklch(0.18 0.040 40 / 0.52)",
            transition: "opacity 0.25s ease",
            pointerEvents: "none",
          }}
        >
          {hasImage ? (
            <>
              <RefreshCw size={20} style={{ color: "oklch(0.94 0.030 80)" }} />
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "'Quattrocento', serif",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "oklch(0.94 0.030 80)",
                  textTransform: "uppercase",
                }}
              >
                Replace
              </span>
            </>
          ) : (
            <>
              <Camera size={20} style={{ color: "oklch(0.94 0.030 80)" }} />
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "'Quattrocento', serif",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "oklch(0.94 0.030 80)",
                  textTransform: "uppercase",
                }}
              >
                Add Photo
              </span>
            </>
          )}
        </div>
      </button>

      {/* Caption only — no date */}
      <div
        className="flex items-center justify-between px-0.5"
        style={{ paddingTop: "6px" }}
      >
        <span
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "14px",
            color: "oklch(0.38 0.040 55)",
            letterSpacing: "0.01em",
            lineHeight: 1.2,
          }}
        >
          {caption}
        </span>
        <Heart
          size={10}
          style={{ color: "oklch(0.58 0.100 20)", flexShrink: 0 }}
          fill="oklch(0.58 0.100 20)"
          className="opacity-70"
        />
      </div>
    </div>
  );
}
