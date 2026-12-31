// "use client";

// import { useEffect, useState } from "react";
// import { db } from "@/firebaseConfig";
// import { collection, getDocs, query, orderBy } from "firebase/firestore";
// import styled from "styled-components";

// // 🎨 THEME COLORS (Consistent with your foundation theme)
// const ThemeGradient = "linear-gradient(135deg, rgba(115, 23, 28, 0.95) 0%, rgba(85, 15, 18, 0.95) 100%)";
// const PrimaryNavy = "rgba(115, 23, 28, 0.95)";
// const Dark = "#0f172a";
// const Border = "#cbd5e1";
// const White = "#ffffff";
// const TextMuted = "#475569";
// const LightBg = "#f8fafc";

// // 🌟 Styled Components for Public Landing Section
// const SectionWrapper = styled.section`
//   padding: 4rem 1.5rem;
//   background-color: ${LightBg};
//   width: 100%;
//   box-sizing: border-box;
// `;

// const ContentContainer = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   display: flex;
//   flex-direction: column;
//   gap: 3rem;
// `;

// const HeaderCenter = styled.div`
//   text-align: center;
//   max-width: 700px;
//   margin: 0 auto;
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
// `;

// const SectionTag = styled.span`
//   font-size: 0.75rem;
//   font-weight: 800;
//   letter-spacing: 0.1em;
//   text-transform: uppercase;
//   color: ${PrimaryNavy};
//   background: rgba(115, 23, 28, 0.08);
//   padding: 6px 14px;
//   border-radius: 20px;
//   align-self: center;
//   border: 1px solid rgba(115, 23, 28, 0.15);
// `;

// const Title = styled.h2`
//   font-size: 2.2rem;
//   font-weight: 900;
//   color: ${Dark};
//   margin: 0;
//   letter-spacing: -0.5px;
//   font-family: serif;

//   @media (max-width: 768px) {
//     font-size: 1.8rem;
//   }
// `;

// const Subtitle = styled.p`
//   font-size: 1rem;
//   color: ${TextMuted};
//   margin: 0;
//   line-height: 1.6;
// `;

// const GroupSection = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 1.5rem;
// `;

// const GroupTitle = styled.h3`
//   font-size: 1.4rem;
//   font-weight: 800;
//   color: ${Dark};
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   border-bottom: 2px solid ${Border};
//   padding-bottom: 0.5rem;
// `;

// const ImpactsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
//   gap: 2rem;
//   width: 100%;
//   box-sizing: border-box;

//   @media (max-width: 640px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const ImpactCard = styled.div`
//   background: ${White};
//   border-radius: 16px;
//   border: 1px solid ${Border};
//   box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
//   display: flex;
//   flex-direction: column;
//   overflow: hidden;
//   transition: all 0.3s ease;

//   &:hover {
//     transform: translateY(-6px);
//     box-shadow: 0 20px 40px rgba(115, 23, 28, 0.12);
//     border-color: rgba(115, 23, 28, 0.3);
//   }

//   img, video {
//     width: 100%;
//     height: 220px;
//     object-fit: cover;
//     background: #000;
//   }
// `;

// const CardBody = styled.div`
//   padding: 1.25rem;
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
//   flex: 1;
// `;

// const CardDesc = styled.p`
//   margin: 0;
//   font-size: 0.92rem;
//   color: ${TextMuted};
//   line-height: 1.6;
// `;

// const EmptyStateText = styled.p`
//   font-size: 0.9rem;
//   color: ${TextMuted};
//   font-style: italic;
//   margin: 0;
// `;

// const LoadingContainer = styled.div`
//   padding: 4rem;
//   text-align: center;
//   color: ${TextMuted};
//   font-weight: 600;
//   font-size: 1rem;
// `;

// export default function PublicImpactsSection() {
//   const [impacts, setImpacts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchPublicImpacts();
//   }, []);

//   const fetchPublicImpacts = async () => {
//     try {
//       setLoading(true);
//       const q = query(collection(db, "foundationImpacts"), orderBy("createdAt", "desc"));
//       const querySnapshot = await getDocs(q);
//       const list = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setImpacts(list);
//     } catch (error) {
//       console.error("Failed to fetch public impacts:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const imageImpacts = impacts.filter((item) => item.mediaType === "image");
//   const videoImpacts = impacts.filter((item) => item.mediaType === "video");

//   if (loading) {
//     return <LoadingContainer>Loading our foundation impact stories...</LoadingContainer>;
//   }

//   // If there are absolutely no posts, you can choose to hide or show a clean fallback
//   if (impacts.length === 0) {
//     return null; 
//   }

//   return (
//     <SectionWrapper>
//       <ContentContainer>
//         <HeaderCenter>
//           <SectionTag>Our Journey & Reach</SectionTag>
//           <Title>Impact Stories in Action 🌟</Title>
//           <Subtitle>
//             Explore real moments, community outreaches, and transformation stories captured through our image and video highlights.
//           </Subtitle>
//         </HeaderCenter>

//         {/* 📸 Images Section (Displayed Above) */}
//         {imageImpacts.length > 0 && (
//           <GroupSection>
//             <GroupTitle>📸 Photo Gallery Highlights</GroupTitle>
//             <ImpactsGrid>
//               {imageImpacts.map((item) => (
//                 <ImpactCard key={item.id}>
//                   <img src={item.url} alt="Impact Highlight" loading="lazy" />
//                   <CardBody>
//                     <CardDesc>{item.description}</CardDesc>
//                   </CardBody>
//                 </ImpactCard>
//               ))}
//             </ImpactsGrid>
//           </GroupSection>
//         )}

//         {/* 🎥 Videos Section (Displayed Below) */}
//         {/* {videoImpacts.length > 0 && (
//           <GroupSection style={{ marginTop: "1.5rem" }}>
//             <GroupTitle>🎥 Video Stories & Documentaries</GroupTitle>
//             <ImpactsGrid>
//               {videoImpacts.map((item) => (
//                 <ImpactCard key={item.id}>
//                   <video src={item.url} controls preload="metadata" />
//                   <CardBody>
//                     <CardDesc>{item.description}</CardDesc>
//                   </CardBody>
//                 </ImpactCard>
//               ))}
//             </ImpactsGrid>
//           </GroupSection>
//         )} */}
//       </ContentContainer>
//     </SectionWrapper>
//   );
// }








"use client";

import { useEffect, useRef, useState } from "react";
import { db } from "@/firebaseConfig";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import styled, { keyframes } from "styled-components";

// 🎨 THEME COLORS
const ThemeGradient = "linear-gradient(135deg, rgba(115, 23, 28, 0.95) 0%, rgba(85, 15, 18, 0.95) 100%)";
const Maroon = "#73171c";
const Dark = "#0f172a";
const Border = "#cbd5e1";
const White = "#ffffff";
const TextMuted = "#475569";
const LightBg = "#f8fafc";

// ⚙️ SETTINGS
const SPEED = 35; // auto-scroll speed, pixels per second
const RESUME_DELAY = 1500; // ms to wait after a swipe or arrow click

const SectionWrapper = styled.section`
  padding: 4rem 1.5rem;
  background: ${LightBg};
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 640px) {
    padding: 3rem 0.75rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 2.25rem;
`;

const Title = styled.h2`
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  font-weight: 900;
  color: ${Dark};
  margin: 0 0 0.75rem;

  &::after {
    content: "";
    display: block;
    width: 72px;
    height: 4px;
    margin: 0.75rem auto 0;
    border-radius: 4px;
    background: ${ThemeGradient};
  }
`;

const Subtitle = styled.p`
  color: ${TextMuted};
  line-height: 1.6;
  margin: 0;
`;

const Viewport = styled.div`
  display: flex;
  gap: var(--gap);
  overflow-x: auto;
  padding: 8px 0 24px;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  --gap: 1.25rem;
  --per-view: 4;

  &::-webkit-scrollbar {
    display: none;
  }
  &:active {
    cursor: grabbing;
  }

  @media (max-width: 1023px) {
    --per-view: 3;
  }
  @media (max-width: 639px) {
    --per-view: 2;
    --gap: 0.65rem;
  }
`;

const Card = styled.article`
  flex: 0 0 calc((100% - (var(--per-view) - 1) * var(--gap)) / var(--per-view));
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: ${White};
  border: 1px solid ${Border};
  border-bottom: 4px solid ${Maroon};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(115, 23, 28, 0.08);

  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    display: block;
    pointer-events: none;
  }
`;

const CardBody = styled.div`
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
`;

const CardDesc = styled.p`
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  min-height: 3em; /* keeps all cards the same height */
  color: ${TextMuted};
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;

  @media (max-width: 639px) {
    font-size: 0.8rem;
  }
`;

const ReadMore = styled.button`
  background: none;
  border: 0;
  padding: 4px 0;
  font-size: 0.82rem;
  font-weight: 800;
  color: ${Maroon};
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  visibility: ${({ $show }) => ($show ? "visible" : "hidden")};
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
`;

const ControlButton = styled.button`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 0;
  background: ${ThemeGradient};
  color: ${White};
  font-size: 1.2rem;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(115, 23, 28, 0.3);

  &:hover {
    filter: brightness(1.2);
  }
  &:focus-visible {
    outline: 3px solid ${Dark};
    outline-offset: 2px;
  }
`;

const rise = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Dialog = styled.dialog`
  width: min(640px, calc(100vw - 2rem));
  // width:100%;
  margin:0 auto;
  max-height: 90vh;
  padding: 0;
  border: 0;
  border-radius: 18px;
  overflow: hidden;
  background: ${White};
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.35);

  &[open] {
    animation: ${rise} 0.25s ease;
  }
  &::backdrop {
    background: rgba(40, 6, 8, 0.75);
    backdrop-filter: blur(4px);
  }
`;

const ModalScroll = styled.div`
  max-height: 90vh;
  overflow-y: auto;

  img {
    width: 100%;
    max-height: 50vh;
    object-fit: contain;
    background: ${Dark};
    display: block;
  }
  p {
    margin: 0;
    padding: 1.5rem;
    color: ${TextMuted};
    line-height: 1.75;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }
`;

const CloseButton = styled(ControlButton)`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
`;

const Loading = styled.div`
  padding: 4rem;
  text-align: center;
  color: ${TextMuted};
  font-weight: 600;
`;


const YouTubeLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 800;
  color: ${White};
  background: ${ThemeGradient};
  text-decoration: none;

  &:hover {
    filter: brightness(1.15);
  }
`;



function ImpactItem({ item, onReadMore, isCopy }) {
  const textRef = useRef(null);
  const [isLong, setIsLong] = useState(false);

  // Show "Read more" only when the text is really longer than 2 lines
  useEffect(() => {
    const el = textRef.current;
    const check = () => setIsLong(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [item.description]);

  return (
    <Card data-card aria-hidden={isCopy || undefined}>
      <img src={item.url} alt="Impact highlight" loading="lazy" draggable={false} />
      <CardBody>
        <CardDesc ref={textRef}>{item.description}</CardDesc>
        <ReadMore
          type="button"
          $show={isLong}
          tabIndex={isCopy ? -1 : 0}
          onClick={() => onReadMore(item)}
        >
          Read more
        </ReadMore>

        {item.youtubeLink && (
          <YouTubeLink
            href={item.youtubeLink}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isCopy ? -1 : 0}
            onPointerDown={(e) => e.stopPropagation()}
          >
            ▶ Watch on YouTube
          </YouTubeLink>
        )}
      </CardBody>
    </Card>
  );
}

function Carousel({ items, onReadMore, modalOpen }) {
  const ref = useRef(null);
  const state = useRef({ holding: false, hover: false, focus: false, until: 0, drag: null });
  const [perView, setPerView] = useState(4);
  const [playing, setPlaying] = useState(true);
  const loop = items.length > perView;
  const slides = loop ? [...items, ...items, ...items] : items;

  useEffect(() => {
    const update = () =>
      setPerView(window.innerWidth < 640 ? 2 : window.innerWidth < 1024 ? 3 : 4);
    update();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Width of one full set of images
  const setWidth = () => {
    const cards = ref.current.querySelectorAll("[data-card]");
    return loop ? cards[items.length].offsetLeft - cards[0].offsetLeft : 0;
  };

  // Stay inside the middle copy so the loop never ends in either direction
  const wrap = (x) => {
    const w = setWidth();
    return w ? w + ((((x - w) % w) + w) % w) : x;
  };

  useEffect(() => {
    if (!loop) return;
    const el = ref.current;
    el.scrollLeft = wrap(el.scrollLeft); // start in the middle copy, keep the current spot
    let pos = el.scrollLeft;
    let last = performance.now();
    let frame;

    const tick = (now) => {
      const s = state.current;
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (s.holding || now < s.until) {
        pos = el.scrollLeft;
      } else {
        if (playing && !modalOpen && !s.hover && !s.focus) pos += SPEED * dt;
        else pos = el.scrollLeft;
        const next = wrap(pos);
        if (Math.abs(next - el.scrollLeft) >= 0.5) el.scrollLeft = next;
        pos = next;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [loop, playing, modalOpen, perView, items.length]);

  const pauseBriefly = () => {
    state.current.until = performance.now() + RESUME_DELAY;
  };

  // Arrow buttons: move by one image
  const move = (direction) => {
    const el = ref.current;
    const cards = el.querySelectorAll("[data-card]");
    if (cards.length < 2) return;
    pauseBriefly();
    el.scrollLeft = wrap(el.scrollLeft);
    el.scrollBy({
      left: direction * (cards[1].offsetLeft - cards[0].offsetLeft),
      behavior: "smooth",
    });
  };

  // Touch: hold to stop, swipe to slide
  const touchStart = () => {
    state.current.holding = true;
    ref.current.scrollLeft = wrap(ref.current.scrollLeft);
  };
  const touchEnd = (e) => {
    if (e.touches.length) return;
    state.current.holding = false;
    pauseBriefly();
  };

  // Mouse: click and drag to slide
  const pointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("button")) return;
    ref.current.scrollLeft = wrap(ref.current.scrollLeft);
    state.current.holding = true;
    state.current.drag = { x: e.clientX, left: ref.current.scrollLeft };
    ref.current.setPointerCapture(e.pointerId);
  };
  const pointerMove = (e) => {
    const { drag } = state.current;
    if (drag) ref.current.scrollLeft = drag.left - (e.clientX - drag.x);
  };
  const pointerUp = () => {
    if (!state.current.drag) return;
    state.current.drag = null;
    state.current.holding = false;
    pauseBriefly();
  };

  return (
    <>
      <Viewport
        ref={ref}
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
        onTouchCancel={touchEnd}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && (state.current.hover = false)}
        onFocus={(e) => (state.current.focus = e.target.matches(":focus-visible"))}
        onBlur={() => (state.current.focus = false)}
        onContextMenu={(e) => e.preventDefault()}
        onScroll={() => {
          // keep waiting while a swipe is still gliding
          if (performance.now() < state.current.until) pauseBriefly();
        }}
      >
        {slides.map((item, i) => (
          <ImpactItem
            key={`${item.id}-${i}`}
            item={item}
            isCopy={loop && (i < items.length || i >= items.length * 2)}
            onReadMore={onReadMore}
          />
        ))}
      </Viewport>

      {loop && (
        <Controls>
          <ControlButton type="button" aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </ControlButton>
          <ControlButton
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? "❚❚" : "▶"}
          </ControlButton>
          <ControlButton type="button" aria-label="Next image" onClick={() => move(1)}>
            →
          </ControlButton>
        </Controls>
      )}
    </>
  );
}

function StoryModal({ item, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const close = () => ref.current.close();

  return (
    <Dialog
      ref={ref}
      aria-label="Impact story"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
    >
      <ModalScroll>
        <img src={item.url} alt="Impact highlight" />
        <p>{item.description}</p>
      </ModalScroll>
      <CloseButton type="button" aria-label="Close" onClick={close}>
        ✕
      </CloseButton>
    </Dialog>
  );
}

export default function PublicImpactsSection() {
  const [impacts, setImpacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchPublicImpacts = async () => {
      try {
        const q = query(collection(db, "foundationImpacts"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        setImpacts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Failed to fetch public impacts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPublicImpacts();
  }, []);

  if (loading) return <Loading>Loading our foundation impact stories...</Loading>;

  const images = impacts.filter((item) => item.mediaType === "image");
  if (images.length === 0) return null;

  return (
    <SectionWrapper>
      <Container>
        <Header>
          <Title>Impact Stories in Action</Title>
          <Subtitle>
            Real moments, community outreaches and transformation stories from our journey.
          </Subtitle>
        </Header>

        <Carousel items={images} onReadMore={setSelected} modalOpen={Boolean(selected)} />
      </Container>

      {selected && <StoryModal item={selected} onClose={() => setSelected(null)} />}
    </SectionWrapper>
  );
}
