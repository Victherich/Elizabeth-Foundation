



// 'use client';

// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import Image from 'next/image';
// import { db } from "@/firebaseConfig";
// import { collection, getDocs, query, orderBy } from "firebase/firestore";

// export default function AnnouncementsSection() {
//   const [announcements, setAnnouncements] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchAnnouncements = async () => {
//       try {
//         setLoading(true);
//         const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
//         const querySnapshot = await getDocs(q);
//         const list = querySnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setAnnouncements(list);
//       } catch (error) {
//         console.error("Failed to fetch announcements:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAnnouncements();
//   }, []);

//   if (loading) {
//     return (
//       <SectionWrapper>
//         <Container>
//           <SubText>Loading announcements...</SubText>
//         </Container>
//       </SectionWrapper>
//     );
//   }

//   if (announcements.length === 0) {
//     return null;
//   }

//   return (
//     <SectionWrapper>
//       <Container>
//         {announcements.map((item) => (
//           <AnnouncementCard key={item.id}>
//             {/* Announcement Tag */}
//             <Badge>
//               <MegaphoneIcon viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
//               </MegaphoneIcon>
//               ANNOUNCEMENT
//             </Badge>

//             {/* Main Headings */}
//             <Heading>
//               {item.title ? item.title.charAt(0).toUpperCase() + item.title.slice(1) : ""}
//             </Heading>
            
//             {item.message && (
//               <SubText>
//                 {item.message.charAt(0).toUpperCase() + item.message.slice(1)}
//               </SubText>
//             )}

//             {/* Flyer / Banner Image Container (Renders only if image exists) */}
//             {item.image && (
//               <FlyerWrapper>
//                 <Image 
//                   src={item.image} 
//                   alt={item.title || "Announcement Flyer"} 
//                   width={900}
//                   height={600}
//                   priority
//                   style={{ width: '100%', height: 'auto', display: 'block' }}
//                 />
//               </FlyerWrapper>
//             )}

//             {/* Optional Link Button/Text */}
//             {item.link && (
//               <ActionLink href={item.link} target="_blank" rel="noopener noreferrer">
//                 Learn More &rarr;
//               </ActionLink>
//             )}
//           </AnnouncementCard>
//         ))}
//       </Container>
//     </SectionWrapper>
//   );
// }

// // --- Styled Components ---

// const SectionWrapper = styled.section`
//   width: 100%;
//   background-color: #fcfcfc;
//   padding: 40px 10px;
//   font-family: inherit;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

// const Container = styled.div`
//   // max-width: 800px;
//   width: 100%;
//   display: flex;
//   // flex-direction: column;
//   align-items: center;
//   justify-content:center;
//   gap: 40px;

//   @media(max-width:768px){
//   flex-direction:column;
//   }
// `;

// const AnnouncementCard = styled.div`
//   width: 100%;
//   background: #ffffff;
//   border-radius: 20px;
//   border: 1px solid #f1f1f1;
//   box-shadow: 0 15px 35px rgba(0, 0, 0, 0.06);
//   padding: 20px 10px;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   text-align: center;
//   box-sizing: border-box;
//   max-width:600px;

//   @media (min-width: 768px) {
//     padding: 20px 10px;
//   }
// `;

// const Badge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   background-color: #7f1d1d;
//   color: #ffffff;
//   font-size: 11px;
//   font-weight: 700;
//   letter-spacing: 1px;
//   padding: 6px 16px;
//   border-radius: 50px;
//   margin-bottom: 20px;
//   text-transform: uppercase;
// `;

// const MegaphoneIcon = styled.svg`
//   width: 14px;
//   height: 14px;
// `;

// const Heading = styled.h1`
//   // font-size: 26px;
//   font-weight: 800;
//   color: #4a1515;
//   // line-height: 1.25;
//   // margin: 0 0 14px 0;
//   // max-width: 700px;

//   @media (min-width: 768px) {
//     font-size: 1.5rem;
//   }
// `;

// const SubText = styled.p`
//   font-size: 15px;
//   color: #515a68;
//   // line-height: 1.6;
//   margin: 0 0 24px 0;
//   max-width: 600px;
// `;

// const FlyerWrapper = styled.div`
//   width: 100%;
//   border-radius: 12px;
//   overflow: hidden;
//   border: 1px solid #f1f1f1;
//   margin-bottom: 24px;
// `;

// const ActionLink = styled.a`
//   font-size: 14px;
//   font-weight: 700;
//   color: #7f1d1d;
//   text-decoration: none;
//   margin-top: 5px;
//   display: inline-block;
//   transition: opacity 0.2s ease;

//   &:hover {
//     opacity: 0.8;
//     text-decoration: underline;
//   }
// `;





'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { db } from "@/firebaseConfig";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

export default function AnnouncementsSection() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const list = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAnnouncements(list);
      } catch (error) {
        console.error("Failed to fetch announcements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  if (loading) {
    return (
      <SectionWrapper>
        <Container>
          <SubText>Loading announcements...</SubText>
        </Container>
      </SectionWrapper>
    );
  }

  if (announcements.length === 0) {
    return null;
  }

  return (
    <SectionWrapper>
      <Container>
        {announcements.map((item) => (
          <AnnouncementCard key={item.id}>
            {/* Announcement Tag */}
            <Badge>
              <MegaphoneIcon viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </MegaphoneIcon>
              ANNOUNCEMENT
            </Badge>

            {/* Main Headings */}
            <Heading>
              {item.title ? item.title.charAt(0).toUpperCase() + item.title.slice(1) : ""}
            </Heading>
            
            {item.message && (
              <SubText>
                {item.message.charAt(0).toUpperCase() + item.message.slice(1)}
              </SubText>
            )}

            {/* Flyer / Banner Image Container (Renders only if image exists) */}
            {item.image && (
              <FlyerWrapper>
                <Image 
                  src={item.image} 
                  alt={item.title || "Announcement Flyer"} 
                  width={900}
                  height={600}
                  priority
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </FlyerWrapper>
            )}

            {/* Video Container (Renders only if video exists) */}
            {item.video && (
              <FlyerWrapper>
                <VideoPlayer src={item.video} controls playsInline preload="metadata" />
              </FlyerWrapper>
            )}

            {/* Optional Link Button/Text */}
            {item.link && (
              <ActionLink href={item.link} target="_blank" rel="noopener noreferrer">
                Learn More &rarr;
              </ActionLink>
            )}
          </AnnouncementCard>
        ))}
      </Container>
    </SectionWrapper>
  );
}

// --- Styled Components ---

const SectionWrapper = styled.section`
  width: 100%;
  background-color: #fcfcfc;
  padding: 40px 10px;
  font-family: inherit;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Container = styled.div`
  // max-width: 800px;
  width: 100%;
  display: flex;
  // flex-direction: column;
  align-items: center;
  justify-content:center;
  gap: 40px;

  @media(max-width:768px){
  flex-direction:column;
  }
`;

const AnnouncementCard = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #f1f1f1;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.06);
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-sizing: border-box;
  max-width:600px;

  @media (min-width: 768px) {
    padding: 20px 10px;
  }
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #7f1d1d;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 6px 16px;
  border-radius: 50px;
  margin-bottom: 20px;
  text-transform: uppercase;
`;

const MegaphoneIcon = styled.svg`
  width: 14px;
  height: 14px;
`;

const Heading = styled.h1`
  // font-size: 26px;
  font-weight: 800;
  color: #4a1515;
  // line-height: 1.25;
  // margin: 0 0 14px 0;
  // max-width: 700px;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`;

const SubText = styled.p`
  font-size: 15px;
  color: #515a68;
  // line-height: 1.6;
  margin: 0 0 24px 0;
  max-width: 600px;
`;

const FlyerWrapper = styled.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f1f1f1;
  margin-bottom: 24px;
`;

const VideoPlayer = styled.video`
  width: 100%;
  max-height: 450px;
  display: block;
  background: #000000;
`;

const ActionLink = styled.a`
  font-size: 14px;
  font-weight: 700;
  color: #7f1d1d;
  text-decoration: none;
  margin-top: 5px;
  display: inline-block;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`;