import Head from 'expo-router/head';
import '../assets/letter.css';

export default function BirthdayLetter() {
  return (
    <main className="mailbox" lang="zh-CN">
      <Head><title>一封来自新加坡的生日信</title></Head>
      <details className="birthday">
        <summary aria-label="打开或合上寄给 Deng Yiwei 的生日信">
          <span className="flap" aria-hidden="true" />
          <span className="sender">寄自　新加坡 · Sha Long</span>
          <span className="postmark" aria-hidden="true">SINGAPORE<br />✈<br />AIR MAIL</span>
          <span className="recipient"><small>北京</small>Deng Yiwei <em>收</em></span>
          <span className="open-label">轻点拆信</span>
          <span className="close-label">‹　收起信件</span>
        </summary>
        <article className="stationery">
          <figure>
            <img src="/beijing-winter.jpg" width="772" height="512" alt="北京颐和园的昆明湖上飘着雪，远处是覆雪的亭子。" />
            <figcaption>北京 · 颐和园</figcaption>
          </figure>
          <div className="letter-body">
            <p>Deng Yiwei：</p>
            <h1>生日快乐！</h1>
            <p>北京下雪了，希望北京的雪能带走你的烦恼。</p>
            <p>愿新的一岁，开心的日子多一点。</p>
            <footer>Sha Long<small>于新加坡</small></footer>
          </div>
          <aside>摄影 <a href="https://commons.wikimedia.org/wiki/File:Summer_Palace,_Beijing_during_winter.JPG">Paul Louis</a> · <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a></aside>
        </article>
      </details>
    </main>
  );
}
