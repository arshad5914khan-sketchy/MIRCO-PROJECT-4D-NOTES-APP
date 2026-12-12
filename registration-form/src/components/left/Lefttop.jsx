import React from 'react'

const Lefttop = () => {
  return (
    <div className="left">
      <style>{`
        .left { display: flex; flex-direction: column; justify-content: space-between; gap: 48px; width: 100%; max-width: 520px; }
        .leftlogo img { height: 40px; width: auto; border-radius: 6px; display: block; }

        .leftbody h1 {
          font-family: var(--display);
          font-weight: 700;
          font-size: clamp(2.2rem, 4.2vw, 3.6rem);
          line-height: 1.05;
          letter-spacing: -0.02em;
          margin: 0 0 16px;
        }
        .leftbody p { margin: 0; max-width: 34ch; font-size: 1.1rem; line-height: 1.5; color: #b8cad1; }

        .leftbottom { margin: 0; padding-top: 28px; border-top: 1px solid var(--petrol-soft); }
        .left-bottom-content {
          margin: 0 0 22px;
          font-family: var(--display);
          font-weight: 500;
          font-size: 1.25rem;
          line-height: 1.4;
          max-width: 40ch;
        }
        .left-bottom-profile { display: flex; align-items: center; gap: 14px; }
        .left-bottom-profile img { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; border: 2px solid var(--amber); }
        .left-bottom-profile p { margin: 0; }
        .left-bottom-profile .name { font-weight: 600; }
        .left-bottom-profile .role { font-size: .9rem; color: #9db3bb; }

        @media (max-width: 860px) {
          .left { gap: 32px; }
          .leftbottom { display: none; }
        }
      `}</style>

      <div className="leftlogo">
        <img src="https://images.unsplash.com/photo-1715753990431-192c4e1695b1?q=80&w=2060&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Winden logo" />
      </div>

      <div className="leftbody">
        <h1>Get started with <span>Winden</span></h1>
        <p>Answer a couple of questions to make sure your business is a good fit.</p>
      </div>

      <figure className="leftbottom">
        <blockquote className="left-bottom-content">
          “Was paying a lot in fees with JPM. I like the pricing transparency and feature offerings.”
        </blockquote>
        <figcaption className="left-bottom-profile">
          <img src="https://images.unsplash.com/photo-1771244702701-6c9edac63255?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Jeremy Winson" />
          <div>
            <p className="name">Jeremy Winson</p>
            <p className="role">Founder, Elite</p>
          </div>
        </figcaption>
      </figure>
    </div>
  )
}

export default Lefttop