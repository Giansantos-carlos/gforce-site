import { track } from '@vercel/analytics'
import { videos } from '../content/videos'
import Reveal from './Reveal'
import { IconPlay } from './icons/Icons'

function Conteudos() {
  if (videos.length === 0) return null

  return (
    <section id="conteudos" className="section">
      <Reveal as="h2" className="section-title">
        Conteúdos
      </Reveal>
      <Reveal className="videos-grid reveal-group">
        {videos.map((video) => (
          <a
            key={video.youtubeId}
            className="video-card"
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => track('video_click', { video: video.youtubeId })}
          >
            <div className="video-card-media">
              <img
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                width={480}
                height={360}
              />
              <span className="video-card-play">
                <IconPlay />
              </span>
            </div>
            <div className="video-card-body">
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </div>
          </a>
        ))}
      </Reveal>
    </section>
  )
}

export default Conteudos
