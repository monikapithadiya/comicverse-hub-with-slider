import React from 'react';
import { useParams } from 'react-router-dom';

const episodes = [
  {
    slug: 'iron-man-begins',
    title: 'Iron Man Begins',
    description: 'Tony Stark builds the first Iron Man suit and takes on terrorists.',
    image: 'https://i.ytimg.com/vi/48_fKsdKaXE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBpoP6KF26u0S8tMl3Cq0hKA5oOPg',
    videoUrl: 'https://www.youtube.com/embed/8ugaeA-nMTc',
  },
  {
    slug: 'the-winter-soldier',
    title: 'The Winter Soldier',
    description: 'Captain America faces off against an old friend under Hydra’s control.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8aR9HxMPICdgRhk0Hy7bI2TI2LxJgZP_u0Q&s',
    videoUrl: 'https://www.youtube.com/embed/7SlILk2WMTI',
  },
  {
    slug: 'avengers-endgame',
    title: 'Avengers: Endgame',
    description: 'The Avengers must assemble again to undo the destruction caused by Thanos.',
    image: 'https://akm-img-a-in.tosshub.com/indiatoday/images/story/201904/avengers_1211_0.jpeg?VersionId=hLcQTLkq1CVnrFrfF7AkJpshgRIzD0o5&size=690:388',
    videoUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
  },
  {
    slug: 'spider-man-no-way-home',
    title: 'Spider-Man: No Way Home',
    description: 'Spider-Man teams up with heroes from different universes to stop a multiverse crisis.',
    image: 'https://wallpapers.com/images/featured/spider-man-no-way-home-pictures-l3ztimmzaeeqfgir.jpg',
    videoUrl: 'https://www.youtube.com/embed/JfVOs4VSpmA',
  },
  {
    slug: 'black-panther',
    title: 'Black Panther',
    description: 'T’Challa returns home to the African nation of Wakanda to take the throne after the death of his father.',
    image: 'https://nmaahc.si.edu/sites/default/files/styles/scale_crop_1920_1200/public/images/blog/2018_39_3_3_001_preview.jpeg?h=95651f9d&itok=MPSd-o72',
    videoUrl: 'https://www.youtube.com/embed/xjDjIWPwcPU',
  },
  // Add more episodes similarly...
];

const EpisodeDetail = () => {
  const { slug } = useParams();
  const episode = episodes.find((ep) => ep.slug === slug);

  if (!episode) {
    return <div style={{ padding: '2rem' }}>Episode not found.</div>;
  }

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{episode.title}</h2>
      <p style={{ fontSize: '1.1rem', color: '#555' }}>{episode.description}</p>
      <div style={{ margin: '2rem auto', maxWidth: '800px' }}>
        <iframe
          width="100%"
          height="450"
          src={episode.videoUrl}
          title={episode.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default EpisodeDetail;
