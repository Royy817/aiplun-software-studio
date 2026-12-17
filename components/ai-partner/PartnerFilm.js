'use client';

import {useRef,useState} from 'react';

export default function PartnerFilm({children}) {
  const player=useRef(null);
  const [started,setStarted]=useState(false);
  const [failed,setFailed]=useState(false);
  async function play() {
    const video=player.current;
    video.src='/media/partner-film.mp4';
    video.controls=true;
    setStarted(true);
    try {
      await video.play();
      video.focus({preventScroll:true});
    } catch {
      if(video.error) setFailed(true);
    }
  }
  return <section className="partner-film" id="intro-film" aria-labelledby="film-heading">
    <div className="ap-wrap film-layout">
      <div className="film-intro">
        <p className="film-label" lang="en">AIPLUN AI PARTNER</p>
        <h2 id="film-heading">15秒でわかる、<br/>AI導入支援の流れ</h2>
        <p>たとえば、問い合わせ対応なら、よくある質問と回答を整理し、AIが返信案を作ります。担当者が確認して送信し、返信にかかる時間やミスの変化を一緒に確かめます。</p>
      </div>
      <figure className="film-figure">
        <div className="film-screen">
          <video ref={player} preload="none" playsInline poster="/media/partner-film.webp" aria-label="AIPLUNのAI導入支援の紹介動画" onError={()=>setFailed(true)}>
            <track kind="captions" src="/media/partner-film.vtt" srcLang="ja" label="日本語"/>
          </video>
          {!started&&<button type="button" aria-label="紹介動画を再生（15秒・音声あり）" onClick={play}>
            <span className="film-play"><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3L21 12 6 21Z" fill="currentColor"/></svg></span>
            <span className="film-time">再生 00:15</span>
          </button>}
        </div>
        <figcaption>支援イメージ</figcaption>
        {failed&&<p role="alert">動画を再生できませんでした。<a href="/media/partner-film.mp4">動画を直接開く</a></p>}
      </figure>
      <div className="film-actions">{children}<a href="#workflow">業務改善の例を見る ↓</a></div>
    </div>
  </section>;
}
