import { useState, useRef, useEffect } from "react";
import confetti from "canvas-confetti";
import "./App.css";

const hearts = ["❤️", "💕", "💖", "💗", "✨"];

function App() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [page, setPage] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [playing, setPlaying] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
const [showMessage, setShowMessage] = useState(false);
const [showButton, setShowButton] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const message =
    "On your special day, I just want to say that you are truly special. May every moment of your life bring a smile to your face. ❤️";

 useEffect(() => {
  if (page === 4) {
    setShowTitle(false);
    setShowMessage(false);
    setShowButton(false);

    setTimeout(() => setShowTitle(true), 1000);
    setTimeout(() => setShowMessage(true), 2200);
    setTimeout(() => setShowButton(true), 3500);
  }

  if (page === 2) {
    let index = 0;

    const timer = setInterval(() => {
      setTypedText(message.slice(0, index));
      index++;

      if (index > message.length) {
        clearInterval(timer);
      }
    }, 45);

    return () => clearInterval(timer);
  }
}, [page]);

  const checkPassword = () => {
    if (password === "love you") {
      setUnlocked(true);

      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
          setPlaying(true);
        }
      }, 100);
    } else{
      alert("Wrong Password ❤️");
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  const firework = () => {
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  if (!unlocked) {
    return (
      
      <div className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#13031f] via-[#4b0082] to-[#ff4da6]">
{/* ⭐ Stars */}
<div className="stars">
  <span className="star">✨</span>
  <span className="star">✨</span>
  <span className="star">⭐</span>
  <span className="star">✨</span>
  <span className="star">⭐</span>
  <span className="star">✨</span>
  <span className="star">⭐</span>
  <span className="star">✨</span>
  <span className="star">⭐</span>
  <span className="star">✨</span>
</div>

{/* ❤️ Floating Hearts */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">
  <div className="floating-heart">❤️</div>
  <div className="floating-heart">💕</div>
  <div className="floating-heart">💖</div>
  <div className="floating-heart">💗</div>
  <div className="floating-heart">❤️</div>
  <div className="floating-heart">💕</div>
  <div className="floating-heart">💖</div>
</div>
{/* 🌹 Falling Roses */}

<div className="pointer-events-none absolute inset-0 overflow-hidden">

  <div className="rose">🌹</div>
  <div className="rose">🌹</div>
  <div className="rose">🌹</div>
  <div className="rose">🌹</div>
  <div className="rose">🌹</div>
  <div className="rose">🌹</div>
  <div className="rose">🌹</div>

</div>
{/* 🌙 Moon */}

<div className="moon">
  🌙
</div>

{/* 🦋 Butterflies */}

<div className="pointer-events-none absolute inset-0 overflow-hidden">

  <div className="butterfly">🦋</div>
  <div className="butterfly">🦋</div>
  <div className="butterfly">🦋</div>
  <div className="butterfly">🦋</div>
  <div className="butterfly">🦋</div>

</div>

{/* ✨ Sparkles */}

<div className="sparkle" style={{top:"15%",left:"20%"}}>✨</div>
<div className="sparkle" style={{top:"30%",left:"80%"}}>✨</div>
<div className="sparkle" style={{top:"70%",left:"15%"}}>✨</div>
<div className="sparkle" style={{top:"85%",left:"65%"}}>✨</div>
<div className="sparkle" style={{top:"50%",left:"50%"}}>✨</div>
        <div className="absolute w-[450px] h-[450px] bg-pink-500/30 rounded-full blur-3xl -top-20 -left-20"></div>

        <div className="absolute w-[400px] h-[400px] bg-purple-500/30 rounded-full blur-3xl -bottom-20 -right-20"></div>

        <div className="absolute inset-0 pointer-events-none">
          {hearts.map((heart, index) => (
            <span
              key={index}
              className="absolute text-5xl animate-pulse"
             style={{
  left: `${15 + index * 18}%`,
  top: `${12 + index * 15}%`,
}}
            >
              {heart}
            </span>
          ))}
        </div>

        <div className="relative w-[380px] rounded-[35px] border border-white/20 bg-white/10 backdrop-blur-2xl p-10 text-center shadow-2xl">

          <div className="text-8xl animate-bounce">
            🎁
          </div>

          <h1 className="mt-6 text-4xl font-bold text-white">
            Secret Birthday Surprise ❤️
          </h1>

          <p className="mt-4 text-white/90">
            Enter the secret password to unlock your magical surprise ✨
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password ❤️"
            className="mt-6 w-full rounded-xl p-3 text-black outline-none"
          />

          <button
            onClick={checkPassword}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 font-bold text-white transition hover:scale-105"
          >
            Unlock Surprise 🔐
          </button>

        </div>

      </div>
    );
  }
    return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-[#10001d] via-[#4b0082] to-[#ff4da6]">

      <audio ref={audioRef} src="/birthday.mp3" />

      <button
        onClick={toggleMusic}
        className="fixed top-5 right-5 z-50 rounded-full bg-pink-500 px-5 py-2 font-semibold text-white shadow-lg hover:bg-pink-600"
      >
        {playing ? "⏸️ 🎵 For You" : "🎵 For You"}
      </button>

      {page === 0 && (
        <div className="relative flex flex-col items-center justify-center">

          <div className="absolute w-96 h-96 rounded-full bg-pink-500/20 blur-3xl"></div>

          <div className="absolute inset-0 pointer-events-none">
            {hearts.map((heart, index) => (
              <span
                key={index}
                className="absolute text-5xl animate-pulse"
                style={{
  left: `${10 + index * 18}%`,
  top: `${15 + index * 12}%`,
}}
              >
                {heart}
              </span>
            ))}
          </div>

          <div className="relative rounded-[35px] border border-white/20 bg-white/10 p-10 backdrop-blur-2xl text-center shadow-2xl w-[420px]">

            <div className="text-9xl animate-bounce">
              🎁
            </div>

            <h1 className="mt-6 text-5xl font-extrabold text-white">
              A Special Gift
            </h1>

            <p className="mt-5 text-lg leading-8 text-white/90">
              Your Wife prepared a beautiful surprise only for you.
              <br />
              Please open🤍 ✨
            </p>

            <button
              onClick={() => setPage(4)}
              className="mt-8 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 px-10 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-105"
            >
              🎁 Open with great smile Please
            </button>

          </div>

        </div>
      )}
      {page === 4 && (
  <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-700 via-purple-900 to-black">

    <div className="text-9xl animate-bounce">
      🎂
    </div>

    {showTitle && (
  <h1 className="mt-8 text-6xl font-extrabold text-white text-center animate-bounce">
    🎉 Happy Birthday My Love ❤️
  </h1>
)}

{showMessage && (
  <p className="mt-8 max-w-xl text-center text-xl text-pink-100 animate-pulse">
    Today is your special day. 💖
    <br />
    I wish Allah fills your life with happiness,
    success, love and countless beautiful moments.
    <br />
    You deserve every smile in this world. ✨
  </p>
)}

{showButton && (
  <button
    onClick={() => {
      firework();
      setTimeout(() => setPage(1), 800);
    }}
    className="mt-10 rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-10 py-4 text-lg font-bold text-white hover:scale-105 transition"
  >
    Continue 🤍
  </button>
)}

  </div>
)}
            {page === 1 && (
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#001d3d] via-[#003566] to-[#000814]">

          <div className="absolute top-10 right-16 text-8xl animate-pulse">
            🌙
          </div>

          <div className="absolute top-20 left-20 text-3xl">✨</div>
          <div className="absolute top-40 right-40 text-2xl">⭐</div>
          <div className="absolute bottom-32 left-36 text-3xl">✨</div>
          <div className="absolute bottom-24 right-28 text-2xl">⭐</div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-[35px] w-[450px] text-center shadow-2xl">

            <h2 className="text-5xl font-bold text-white">
              🤍 Special Dua
            </h2>

            <p className="text-white/90 mt-6 leading-8 text-lg">
              May Allah always protect you, fill your life
              with happiness, success, peace and endless
              blessings. Ameen 🤲✨
            </p>

           <button
  onClick={() => {
    firework();
    setTimeout(() => setPage(2), 800);
  }}
  className="mt-10 rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-10 py-4 text-lg font-bold text-white hover:scale-105 transition"
>
  Continue 🤍
</button>

          </div>

        </div>
      )}

      {page === 2 && (
        <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#3b003b] via-[#7b1fa2] to-[#ff5ca8]">

          <div className="absolute top-10 left-10 text-6xl animate-bounce">
            🌹
          </div>

          <div className="absolute bottom-10 right-10 text-6xl animate-bounce">
            🌹
          </div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-[35px] w-[500px] text-center shadow-2xl">

            <h2 className="text-5xl font-bold text-white">
              💌 Love Letter
            </h2>

            <p className="text-white mt-6 text-lg leading-8">
              {typedText}
            </p>

            <button
              onClick={() => setPage(3)}
              className="mt-8 bg-gradient-to-r from-pink-500 to-red-500 text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Final Surprise 🎆
            </button>

          </div>

        </div>
      )}

      {page === 3 && (
        <div
          onClick={firework}
          className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#000814] via-[#240046] to-[#ff006e]"
        >

          <div className="absolute top-16 left-16 text-6xl animate-bounce">
            🎈
          </div>

          <div className="absolute top-20 right-20 text-6xl animate-bounce">
            🎈
          </div>

          <div className="absolute bottom-20 left-20 text-5xl animate-pulse">
            ❤️
          </div>

          <div className="absolute bottom-20 right-20 text-5xl animate-pulse">
            💖
          </div>

          <div className="text-9xl animate-bounce">
            💖
          </div>

          <h1 className="text-6xl font-bold text-white mt-6">
            Forever Your's Fethi ❤️
          </h1>

          <p className="text-pink-200 text-lg mt-4 italic text-center max-w-xl leading-8">
  No matter where life takes us,
  <br />
  my heart will always choose you.
  <br />
  Happy Birthday, My Love. ❤️✨
</p>

        </div>
      )}

    </div>
  );
}

export default App;