import { Heart, Instagram, Music2, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BotanicalCorner } from "./components/BotanicalCorner";
import { PolaroidCard } from "./components/PolaroidCard";

const MOMENTS = [
  {
    defaultSrc:
      "/assets/img-20260125-wa0010-019d61d7-e5b8-736f-8949-955e0caed523.jpg",
    caption: "my sunshine",
  },
  {
    defaultSrc:
      "/assets/img-20260204-wa0030-019d61d7-e680-70e9-b7a2-79788c4abaec.jpg",
    caption: "my favourite smile",
  },
  {
    defaultSrc:
      "/assets/img-20260215-wa0028-019d61d7-fb2d-76fa-b9fc-4617d904fd2c.jpg",
    caption: "my safe place",
  },
  {
    defaultSrc:
      "/assets/img-20260226-wa0013-019d61d7-ebe7-7199-93dd-f4404e98161c.jpg",
    caption: "my whole heart",
  },
  {
    defaultSrc:
      "/assets/img-20260322-wa0019-019d61d7-e787-72df-b350-25fe8163cd62.jpg",
    caption: "us, always",
  },
  {
    defaultSrc:
      "/assets/img-20260329-wa0043-019d61d7-fa60-75dc-a248-631c577a846a.jpg",
    caption: "forever & ever",
  },
  {
    defaultSrc:
      "/assets/img-20260329-wa0047-019d61d7-fc7c-735d-8abf-a3fd9be0a625.jpg",
    caption: "my person",
  },
  {
    defaultSrc:
      "/assets/img-20260405-wa0015-019d61d7-fa99-74d8-ac3f-259926d4c157.jpg",
    caption: "endlessly, you",
  },
];

const NAV_LINKS = [
  { label: "OUR STORY", href: "#hero" },
  { label: "LOVE NOTES", href: "#love-notes" },
  { label: "MOMENTS", href: "#moments" },
  { label: "SWEET WORDS", href: "#wishes" },
];

function OrnamentDivider() {
  return (
    <div style={{ margin: "0 3rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          padding: "0.5rem 0",
          color: "oklch(0.55 0.065 70)",
          opacity: 0.75,
        }}
      >
        <div
          style={{
            height: "1px",
            flex: 1,
            background:
              "linear-gradient(to right, transparent, oklch(0.55 0.065 70 / 0.6))",
          }}
        />
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
            letterSpacing: "0.5rem",
          }}
        >
          ❧ ✦ ❧
        </span>
        <div
          style={{
            height: "1px",
            flex: 1,
            background:
              "linear-gradient(to left, transparent, oklch(0.55 0.065 70 / 0.6))",
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const currentYear = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const [uploadedPhotos, setUploadedPhotos] = useState<(string | undefined)[]>(
    Array(8).fill(undefined),
  );

  const [videoError, setVideoError] = useState(false);
  const [showTapToPlay, setShowTapToPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setShowTapToPlay(false);
        })
        .catch(() => {
          setShowTapToPlay(true);
        });
    }
  }, []);

  function handleTapToPlay() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video
      .play()
      .then(() => {
        setIsPlaying(true);
        setShowTapToPlay(false);
      })
      .catch(() => {
        setVideoError(true);
      });
  }

  function handleUpload(index: number, dataUrl: string) {
    setUploadedPhotos((prev) => {
      const next = [...prev];
      next[index] = dataUrl;
      return next;
    });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "oklch(0.18 0.040 40)",
        backgroundImage:
          "radial-gradient(ellipse at 50% 0%, oklch(0.25 0.045 45 / 0.5) 0%, transparent 70%)",
        fontFamily: "'Quattrocento', serif",
        padding: "2rem 1rem",
      }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: "1024px",
          backgroundImage: `url('/assets/generated/vintage-paper-texture.dim_800x800.jpg'), linear-gradient(135deg, oklch(0.97 0.028 82 / 0.92) 0%, oklch(0.92 0.032 76 / 0.95) 100%)`,
          backgroundBlendMode: "multiply",
          backgroundRepeat: "repeat, no-repeat",
          backgroundSize: "800px 800px, cover",
          border: "3px double oklch(0.55 0.065 70)",
          outline: "1px solid oklch(0.65 0.055 70 / 0.40)",
          outlineOffset: "-8px",
          boxShadow:
            "0 16px 80px oklch(0.08 0.020 40 / 0.70), 0 4px 20px oklch(0.08 0.020 40 / 0.40)",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        {/* ─── HEADER ─── */}
        <header
          data-ocid="header.section"
          className="sticky top-0 z-50"
          style={{
            backgroundColor: "oklch(0.26 0.042 45)",
            borderBottom: "2px solid oklch(0.55 0.065 70 / 0.6)",
          }}
        >
          <div
            style={{
              height: "2px",
              background:
                "linear-gradient(to right, transparent, oklch(0.55 0.065 70 / 0.4), transparent)",
            }}
          />
          <div className="flex items-center justify-between px-8 py-4">
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.15rem",
                fontWeight: 400,
                fontStyle: "italic",
                color: "oklch(0.88 0.030 80)",
                letterSpacing: "0.08em",
              }}
            >
              ✦ For My Love
            </div>
            <nav aria-label="Main navigation">
              <ul className="hidden sm:flex items-center gap-6">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "-")}.link`}
                      style={{
                        fontFamily: "'Quattrocento', serif",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.20em",
                        color: "oklch(0.72 0.040 75)",
                        textDecoration: "none",
                        textTransform: "uppercase" as const,
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLAnchorElement).style.color =
                          "oklch(0.88 0.030 80)";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLAnchorElement).style.color =
                          "oklch(0.72 0.040 75)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="sm:hidden">
                <Heart
                  size={18}
                  style={{ color: "oklch(0.58 0.100 20)" }}
                  fill="oklch(0.58 0.100 20)"
                />
              </div>
            </nav>
          </div>
        </header>

        {/* ─── HERO ─── */}
        <section id="hero" data-ocid="hero.section" className="relative">
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ minHeight: "520px" }}
          >
            <div
              className="relative overflow-hidden"
              style={{ minHeight: "420px" }}
            >
              {videoError ? (
                <img
                  src="/assets/img-20260125-wa0010-019d61d7-e5b8-736f-8949-955e0caed523.jpg"
                  alt="Our memory"
                  className="w-full h-full object-cover"
                  style={{ display: "block", minHeight: "420px" }}
                />
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                    style={{
                      display: "block",
                      minHeight: "420px",
                    }}
                    onError={() => setVideoError(true)}
                    onPlay={() => {
                      setIsPlaying(true);
                      setShowTapToPlay(false);
                    }}
                  >
                    <source
                      src="/assets/lv_7572570972520238389_20260406130258-019d61f3-86ea-7357-a6d8-292564d44507.mp4"
                      type="video/mp4"
                    />
                  </video>

                  {/* Tap to Play overlay */}
                  {showTapToPlay && !isPlaying && (
                    <button
                      type="button"
                      onClick={handleTapToPlay}
                      aria-label="Tap to play video"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        background: "oklch(0.12 0.025 40 / 0.55)",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "1rem",
                        zIndex: 10,
                      }}
                    >
                      <div
                        style={{
                          width: "68px",
                          height: "68px",
                          borderRadius: "50%",
                          background: "oklch(0.94 0.030 80 / 0.92)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 4px 24px oklch(0.08 0.020 40 / 0.50)",
                          transition: "transform 0.2s",
                        }}
                      >
                        <Play
                          size={28}
                          style={{
                            color: "oklch(0.32 0.038 50)",
                            marginLeft: "4px",
                          }}
                          fill="oklch(0.32 0.038 50)"
                        />
                      </div>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "0.85rem",
                          fontStyle: "italic",
                          color: "oklch(0.94 0.030 80)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        Tap to play
                      </p>
                    </button>
                  )}
                </>
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, transparent 60%, oklch(0.94 0.030 80 / 0.15)), linear-gradient(to top, oklch(0.22 0.025 50 / 0.12) 0%, transparent 40%)",
                  pointerEvents: "none",
                  zIndex: 5,
                }}
              />
            </div>

            <div
              className="relative flex flex-col justify-center px-10 py-14"
              style={{ backgroundColor: "transparent" }}
            >
              <BotanicalCorner position="top-right" size={80} />
              <BotanicalCorner position="bottom-right" size={72} />

              <div className="animate-fade-slide-up">
                <p
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "1.6rem",
                    color: "oklch(0.55 0.065 70)",
                    marginBottom: "0.75rem",
                  }}
                >
                  A love letter, just for you
                </p>

                <h1
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                    fontWeight: 300,
                    lineHeight: 1.12,
                    fontStyle: "italic",
                    color: "oklch(0.22 0.025 50)",
                    marginBottom: "1.25rem",
                  }}
                >
                  Happy Birthday,
                  <br />
                  My Love{" "}
                  <span
                    className="animate-heart"
                    style={{
                      color: "oklch(0.58 0.100 20)",
                      fontStyle: "normal",
                    }}
                  >
                    ♡
                  </span>
                </h1>

                <p
                  className="animate-fade-slide-up animate-delay-200"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem",
                    lineHeight: 1.9,
                    fontStyle: "italic",
                    color: "oklch(0.40 0.038 58)",
                    marginBottom: "2rem",
                    maxWidth: "340px",
                  }}
                >
                  You are the softest thing that ever happened to me — gentle,
                  warm, and entirely irreplaceable.
                </p>

                <a
                  href="#love-notes"
                  data-ocid="hero.primary_button"
                  className="animate-fade-slide-up animate-delay-300 inline-block"
                  style={{
                    fontFamily: "'Quattrocento', serif",
                    fontSize: "0.70rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textDecoration: "none",
                    padding: "0.75rem 1.75rem",
                    backgroundColor: "oklch(0.68 0.065 68)",
                    color: "oklch(0.18 0.025 50)",
                    border: "1px solid oklch(0.55 0.065 70)",
                    borderRadius: "2px",
                    transition: "background-color 0.2s, transform 0.2s",
                    textTransform: "uppercase" as const,
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.backgroundColor = "oklch(0.60 0.068 66)";
                    (e.currentTarget as HTMLAnchorElement).style.transform =
                      "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.backgroundColor = "oklch(0.68 0.065 68)";
                    (e.currentTarget as HTMLAnchorElement).style.transform = "";
                  }}
                >
                  Read My Birthday Note
                </a>
              </div>
            </div>
          </div>
        </section>

        <OrnamentDivider />

        {/* ─── LOVE NOTES + QUICK MOMENTS ─── */}
        <section
          id="love-notes"
          data-ocid="love-notes.section"
          className="grid grid-cols-1 md:grid-cols-2 gap-0"
          style={{ padding: "4rem 0" }}
        >
          <div
            className="flex flex-col items-center justify-center px-10 py-8"
            style={{ borderRight: "1px solid oklch(0.65 0.045 70 / 0.30)" }}
          >
            <p className="section-title mb-8">Love Notes</p>

            <div
              className="lined-paper"
              style={{
                background: "oklch(0.93 0.028 78)",
                border: "1px solid oklch(0.72 0.045 72)",
                borderRadius: "2px",
                padding: "2.5rem 2rem",
                maxWidth: "380px",
                width: "100%",
                boxShadow:
                  "0 2px 16px oklch(0.18 0.040 40 / 0.12), 2px 3px 0 oklch(0.65 0.045 70 / 0.25)",
                position: "relative" as const,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "5.5rem",
                  lineHeight: 1,
                  color: "oklch(0.55 0.065 70)",
                  position: "absolute" as const,
                  top: "0.5rem",
                  left: "1.25rem",
                  opacity: 0.45,
                  pointerEvents: "none" as const,
                }}
              >
                &ldquo;
              </span>

              <p
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "1.35rem",
                  lineHeight: 1.9,
                  color: "oklch(0.22 0.025 50)",
                  textAlign: "center",
                  paddingTop: "1.5rem",
                  paddingBottom: "0.5rem",
                }}
              >
                Babe, from the day I met you I started dreaming about you from
                the very start and see how far we have come together. Many more
                miles to go though but I just wish you stay healthy, happy and
                satisfied with this journey alongside me. I&apos;ll be always
                there for you.{" "}
                <span style={{ color: "oklch(0.58 0.100 20)" }}>♡</span>
              </p>

              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.95rem",
                  fontStyle: "italic",
                  textAlign: "center",
                  color: "oklch(0.42 0.035 60)",
                  marginTop: "1rem",
                  letterSpacing: "0.04em",
                }}
              >
                — Yours, always
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center px-10 py-8">
            <p className="section-title mb-8">Shared Moments</p>

            <div
              className="grid grid-cols-2 gap-6"
              style={{ maxWidth: "340px", width: "100%" }}
            >
              {MOMENTS.slice(0, 4).map((moment, i) => (
                <PolaroidCard
                  key={moment.caption}
                  imageSrc={moment.defaultSrc}
                  uploadedSrc={uploadedPhotos[i]}
                  caption={moment.caption}
                  index={i}
                  onUpload={(dataUrl) => handleUpload(i, dataUrl)}
                />
              ))}
            </div>

            <a
              href="#moments"
              data-ocid="moments-preview.link"
              style={{
                marginTop: "1.5rem",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textDecoration: "none",
                color: "oklch(0.42 0.035 60)",
                textTransform: "uppercase" as const,
                borderBottom: "1px solid oklch(0.55 0.065 70 / 0.5)",
                paddingBottom: "2px",
                transition: "color 0.2s",
                fontFamily: "'Quattrocento', serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.22 0.025 50)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "oklch(0.42 0.035 60)";
              }}
            >
              See All Moments →
            </a>
          </div>
        </section>

        <OrnamentDivider />

        {/* ─── SHARED MOMENTS GALLERY ─── */}
        <section
          id="moments"
          data-ocid="moments.section"
          style={{ padding: "5rem 3rem" }}
        >
          <p
            className="section-title"
            style={{ textAlign: "center", marginBottom: "0.75rem" }}
          >
            Shared Moments
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 300,
              fontStyle: "italic",
              textAlign: "center",
              color: "oklch(0.22 0.025 50)",
              marginBottom: "0.75rem",
            }}
          >
            Every picture, a love story
          </h2>
          <p
            style={{
              textAlign: "center",
              fontFamily: "'Great Vibes', cursive",
              fontSize: "1.1rem",
              color: "oklch(0.42 0.035 60)",
              marginBottom: "3rem",
            }}
          >
            Little pieces of us, kept close to my heart
          </p>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8"
            data-ocid="moments.list"
            style={{ alignItems: "start" }}
          >
            {MOMENTS.map((moment, position) => (
              <div
                key={moment.caption}
                data-ocid={`moments.item.${position + 1}`}
                style={{ padding: "8px 4px" }}
              >
                <PolaroidCard
                  imageSrc={moment.defaultSrc}
                  uploadedSrc={uploadedPhotos[position]}
                  caption={moment.caption}
                  index={position}
                  onUpload={(dataUrl) => handleUpload(position, dataUrl)}
                />
              </div>
            ))}
          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "2.5rem",
              fontFamily: "'Great Vibes', cursive",
              fontSize: "1.1rem",
              color: "oklch(0.55 0.065 70)",
            }}
          >
            Click any frame to add your own memories ✦
          </p>
        </section>

        <OrnamentDivider />

        {/* ─── SWEET WORDS ─── */}
        <section
          id="wishes"
          data-ocid="wishes.section"
          style={{ padding: "5rem 3rem" }}
        >
          <p
            className="section-title"
            style={{ textAlign: "center", marginBottom: "0.75rem" }}
          >
            Sweet Words
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 300,
              fontStyle: "italic",
              textAlign: "center",
              color: "oklch(0.22 0.025 50)",
              marginBottom: "3.5rem",
            }}
          >
            All the things I want you to know
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                quote:
                  "You are the poem I never knew how to write, and this life is the story I always wanted to tell.",
                attr: "— for you, always",
              },
              {
                quote:
                  "In a world full of noise, you are my quiet. In a life full of rushing, you are my home.",
                attr: "— because of you",
              },
              {
                quote:
                  "I love you not just for who you are, but for who I become when I am with you.",
                attr: "— with my whole heart",
              },
            ].map((item) => (
              <div
                key={item.attr}
                style={{
                  background: "oklch(0.90 0.030 76)",
                  border: "1px solid oklch(0.68 0.048 70)",
                  borderRadius: "2px",
                  padding: "2.5rem 2rem",
                  boxShadow:
                    "0 2px 16px oklch(0.18 0.040 40 / 0.10), 2px 3px 0 oklch(0.62 0.048 68 / 0.30)",
                  position: "relative" as const,
                  display: "flex",
                  flexDirection: "column" as const,
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    position: "absolute" as const,
                    top: 0,
                    left: "2rem",
                    right: "2rem",
                    height: "2px",
                    background:
                      "linear-gradient(to right, transparent, oklch(0.55 0.065 70), transparent)",
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem",
                    fontStyle: "italic",
                    lineHeight: 1.8,
                    color: "oklch(0.25 0.028 50)",
                    textAlign: "center",
                  }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "1rem",
                    color: "oklch(0.42 0.035 60)",
                  }}
                >
                  {item.attr}
                </p>
              </div>
            ))}
          </div>

          {/* Long love letter */}
          <div
            className="lined-paper"
            style={{
              background: "oklch(0.93 0.028 78)",
              border: "1px solid oklch(0.72 0.045 72)",
              borderRadius: "2px",
              padding: "3rem 3.5rem",
              maxWidth: "680px",
              margin: "0 auto",
              boxShadow:
                "0 2px 16px oklch(0.18 0.040 40 / 0.12), 2px 3px 0 oklch(0.65 0.045 70 / 0.25)",
              position: "relative" as const,
            }}
          >
            <div
              style={{
                position: "absolute" as const,
                top: 0,
                left: "2rem",
                right: "2rem",
                height: "2px",
                background:
                  "linear-gradient(to right, transparent, oklch(0.55 0.065 70), transparent)",
              }}
            />
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.35rem",
                fontWeight: 600,
                fontStyle: "italic",
                lineHeight: 2,
                color: "oklch(0.22 0.025 50)",
                textAlign: "center",
                marginBottom: "1.25rem",
              }}
            >
              Happy Birthday, babe ❤️
            </p>
            <p
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "1.25rem",
                lineHeight: 2,
                color: "oklch(0.22 0.025 50)",
                textAlign: "center",
                marginBottom: "1.5rem",
              }}
            >
              You make my world brighter just by being in it. Your smile, your
              care, and the way you understand me mean more than I can ever
              explain. I&apos;m truly lucky to have you in my life.
              <br />
              <br />I hope this year brings you all the happiness, love, and
              success you deserve. I&apos;ll always be right here, with you,
              through everything.
              <br />
              <br />
              Love you always 💫
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  height: "1px",
                  width: "3rem",
                  background: "oklch(0.55 0.065 70)",
                }}
              />
              <Heart
                size={16}
                style={{ color: "oklch(0.58 0.100 20)" }}
                fill="oklch(0.58 0.100 20)"
                className="animate-heart"
              />
              <div
                style={{
                  height: "1px",
                  width: "3rem",
                  background: "oklch(0.55 0.065 70)",
                }}
              />
            </div>
          </div>
        </section>

        {/* ─── FOOTER ─── */}
        <footer
          data-ocid="footer.section"
          style={{
            backgroundColor: "oklch(0.22 0.038 44)",
            borderTop: "2px solid oklch(0.55 0.065 70 / 0.5)",
            padding: "3rem 3rem 1.5rem",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <p
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "1.5rem",
                  color: "oklch(0.88 0.030 80)",
                  marginBottom: "0.5rem",
                }}
              >
                With all my love,
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1rem",
                  fontStyle: "italic",
                  color: "oklch(0.93 0.025 80)",
                  marginBottom: "0.35rem",
                }}
              >
                Your Love
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "oklch(0.72 0.040 75)",
                  fontStyle: "italic",
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                Made for you, on your special day
              </p>
            </div>

            <div className="flex flex-col items-center justify-start gap-2">
              <p
                style={{
                  fontFamily: "'Quattrocento', serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase" as const,
                  color: "oklch(0.72 0.040 75)",
                  marginBottom: "0.5rem",
                }}
              >
                Navigation
              </p>
              {[
                { label: "Love Notes", href: "#love-notes" },
                { label: "Moments", href: "#moments" },
                { label: "Sweet Words", href: "#wishes" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`footer.${link.label.toLowerCase().replace(" ", "-")}.link`}
                  style={{
                    fontSize: "0.82rem",
                    color: "oklch(0.72 0.040 75)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.93 0.025 80)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.72 0.040 75)";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col items-end justify-start gap-3">
              <p
                style={{
                  fontFamily: "'Quattrocento', serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase" as const,
                  color: "oklch(0.72 0.040 75)",
                  marginBottom: "0.25rem",
                }}
              >
                Share the Love
              </p>
              <div className="flex gap-4">
                {[
                  {
                    icon: <Instagram size={18} />,
                    label: "Instagram",
                    id: "instagram",
                  },
                  { icon: <Music2 size={18} />, label: "Music", id: "music" },
                ].map(({ icon, label, id }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    data-ocid={`footer.${id}.button`}
                    style={{
                      background: "none",
                      border: "none",
                      padding: "4px",
                      cursor: "pointer",
                      color: "oklch(0.72 0.040 75)",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "oklch(0.93 0.025 80)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "oklch(0.72 0.040 75)";
                    }}
                  >
                    {icon}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Send love"
                  data-ocid="footer.heart.button"
                  style={{
                    background: "none",
                    border: "none",
                    padding: "4px",
                    cursor: "pointer",
                    color: "oklch(0.58 0.100 20)",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "";
                  }}
                >
                  <Heart size={18} fill="oklch(0.58 0.100 20)" />
                </button>
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              paddingTop: "1.5rem",
              borderTop: "1px solid oklch(0.55 0.065 70 / 0.35)",
              marginBottom: "1rem",
            }}
          >
            <p
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "2.2rem",
                color: "oklch(0.68 0.065 68)",
                letterSpacing: "0.02em",
              }}
            >
              Happy Birthday, My Love!
            </p>
          </div>

          <div
            style={{
              textAlign: "center",
              paddingTop: "0.75rem",
              borderTop: "1px solid oklch(0.55 0.065 70 / 0.20)",
            }}
          >
            <p
              style={{
                fontSize: "0.7rem",
                color: "oklch(0.62 0.035 70)",
                fontFamily: "'Quattrocento', serif",
              }}
            >
              &copy; {currentYear}. Built with{" "}
              <Heart
                size={10}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  color: "oklch(0.58 0.100 20)",
                }}
                fill="oklch(0.58 0.100 20)"
              />{" "}
              using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "oklch(0.72 0.040 75)",
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
