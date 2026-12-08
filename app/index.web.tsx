import { useEffect, useRef, useState } from 'react';
import Head from 'expo-router/head';
import '../assets/letter.css';

export default function BirthdayLetter() {
  const [opening, setOpening] = useState(false);

  const audio = useRef<AudioContext | null>(null);
  const decoded = useRef<Promise<AudioBuffer> | null>(null);
  const voice = useRef<AudioBufferSourceNode | null>(null);
  const generation = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  function stopMusic() {
    generation.current++;
    voice.current?.stop();
    voice.current = null;
    setPlaying(false);
  }

  async function playMusic() {
    const request = ++generation.current;
    try {
      const ctx = audio.current ??= new AudioContext();
      const ready = ctx.resume();
      decoded.current ??= fetch('/lakeside-piano.wav')
        .then(response => {
          if (!response.ok) throw new Error('Music unavailable');
          return response.arrayBuffer();
        })
        .then(bytes => ctx.decodeAudioData(bytes))
        .catch(error => { decoded.current = null; throw error; });
      const [buffer] = await Promise.all([decoded.current, ready]);
      if (request !== generation.current || voice.current) return;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.4);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gain).connect(ctx.destination);
      source.onended = () => { source.disconnect(); gain.disconnect(); };
      source.start();
      voice.current = source;
      setPlaying(true);
    } catch {
      if (request === generation.current) setPlaying(false);
    }
  }

  useEffect(() => () => {
    generation.current++;
    voice.current?.stop();
    void audio.current?.close();
  }, []);

  return (
    <main className="mailbox" lang="zh-CN">
      <Head><title>一封来自新加坡的生日信</title></Head>
      <div className="winter-scene" aria-hidden="true">
        <div className="snow far" /><div className="snow near" />
      </div>
      <details className={opening ? 'birthday opening' : 'birthday'}>
        <summary
          onClick={(event) => {
            const envelope = event.currentTarget.closest('details');
            if (envelope?.open) { stopMusic(); return; }
            if (opening) { event.preventDefault(); return; }
            if (!muted) void playMusic();
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            event.preventDefault();
            setOpening(true);
          }}
          onAnimationEnd={(event) => {
            if (event.animationName !== 'withdraw' || !opening) return;
            const envelope = event.currentTarget.closest('details');
            if (envelope) envelope.open = true;
            setOpening(false);
          }}
          aria-label="打开或合上寄给 Deng Yiwei 的生日信">
          <span className="insert" aria-hidden="true" />
          <span className="flap" aria-hidden="true" />
          <span className="sender">寄自　新加坡 · Sha Long</span>
          <span className="postmark" aria-hidden="true">SINGAPORE<br />✈<br />AIR MAIL</span>
          <span className="recipient"><small>北京</small>Deng Yiwei <em>收</em></span>
          <span className="open-label">轻点拆信</span>
          <span className="close-label">‹　收起信件</span>
        </summary>
        <button type="button" className="music-switch" onClick={() => {
          setMuted(playing);
          if (playing) stopMusic();
          else void playMusic();
        }}>{playing ? '♫ 静音' : '♪ 播放音乐'}</button>
        <article className="stationery">
          <figure>
            <img src="/weiming-snow.webp" width="1080" height="1440" alt="博雅塔隐在未名湖畔的风雪和树影中。" />
            <figcaption>北京大学 · 未名湖畔</figcaption>
          </figure>
          <div className="letter-body">
            <p>Deng Yiwei：</p>
            <div className="birthday-wishes">
              <h1>生日快乐呀！🎂</h1>
              <p>北京下雪啦 ❄️ 希望北京的雪能带走你的烦恼～</p>
              <p>愿你在新的一年里，<br />多一点散步看雪的闲心，<br />多几个能自然醒的早晨～</p>
            </div>
            <footer>Sha Long<small>于新加坡</small></footer>
          </div>
          <aside>信纸摄影　<a href="https://news.pku.edu.cn/info/7921/3345791.htm">北京大学融媒体中心《燕园初雪》</a><br />背景摄影　<a href="https://commons.wikimedia.org/wiki/File:Summer_Palace,_Beijing_during_winter.JPG">Paul Louis</a> · <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a></aside>
        </article>
      </details>
    </main>
  );
}
