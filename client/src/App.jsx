import { useState } from "react";
import "./App.css";

const skins = [
  {
    id: 1,
    name: 'Desert Eagle "Vermilion"',
    price: "99 000",
    image: "/deagle-vermilion.png",
  },
  {
    id: 2,
    name: 'Desert Eagle "Vermilion" ST',
    price: "99 000",
    image: "/deagle-vermilion-st.png",
  },
  {
    id: 3,
    name: 'AKR "Vermilion"',
    price: "99 000",
    image: "/Снимок экрана 2026-03-17 203417.png",
  },
  {
    id: 4,
    name: 'AKR "Vermilion" ST',
    price: "99 000",
    image: "/Снимок экрана 2026-03-17 203747.png",
  },
  {
    id: 5,
    name: 'AKR "Genesis"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 204131.png",
  },
  {
    id: 6,
    name: 'Mantis "Genesis"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 204443.png",
  },
  {
    id: 7,
    name: 'Gloves "Spectral"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 204729.png",
  },
  {
    id: 8,
    name: 'Gloves "Feral" ',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 205112.png",
  },
  {
    id: 9,
    name: 'Gloves "Onyx"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 205309.png", 
  },
  {
    id: 10,
    name: 'Gloves "Gangster"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 205431.png",
  },
  {
    id: 11,
    name: 'Gloves "Burning Fists"',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 211131.png",
  },
  {
    id: 12,
    name: 'Gloves "Slash" ',
    price: "88 000",
    image: "/Снимок экрана 2026-03-17 213137.png",
  },
];

export default function App() {
  const [showEnterModal, setShowEnterModal] = useState(true);
  const [selectedSkin, setSelectedSkin] = useState(null);
  const [playerId, setPlayerId] = useState("");
  const [successText, setSuccessText] = useState("");
  const [balance] = useState("100 ming");

  const openBuyModal = (skin) => {
    setSelectedSkin(skin);
    setPlayerId("");
    setSuccessText("");
  };

  const closeBuyModal = () => {
    setSelectedSkin(null);
    setPlayerId("");
    setSuccessText("");
  };

  const handleSend = () => {
    if (playerId.trim() === "") {
      alert("ID raqamini kiriting");
      return;
    }
    setSuccessText("Skin tushdi");
  };

  return (
    <div className="page">
      {showEnterModal && (
        <div className="overlay">
          <div className="modal enter-modal">
            <h1>Standoff 2 skin savdo</h1>
            <p>Skin sotib olish sayti</p>
            <button className="main-btn" onClick={() => setShowEnterModal(false)}>
              Saytga kirish
            </button>
          </div>
        </div>
      )}

      <header className="topbar">
        <div>
          <h2>Standoff 2 skin savdo</h2>
          <p>Skin sotib olish</p>
        </div>

        <div className="balance-box">
          <span>Balans</span>
          <strong>{balance}</strong>
        </div>
      </header>

      <main className="container">
        <h3 className="section-title">Skin sotib olish</h3>

        <div className="grid">
          {skins.map((skin) => (
            <div className="card" key={skin.id}>
              <img src={skin.image} alt={skin.name} className="card-img" />
              <div className="card-body">
                <h4>{skin.name}</h4>
                <button className="price-btn" onClick={() => openBuyModal(skin)}>
                  {skin.price}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedSkin && (
        <div className="overlay">
          <div className="modal">
            <h3>{selectedSkin.name}</h3>
            <p className="price-text">Narxi: {selectedSkin.price}</p>

            {!successText ? (
              <>
                <input
                  type="text"
                  placeholder="ID raqami"
                  value={playerId}
                  onChange={(e) => setPlayerId(e.target.value)}
                  className="input"
                />

                <div className="btn-row">
                  <button className="cancel-btn" onClick={closeBuyModal}>
                    Bekor qilish
                  </button>
                  <button className="send-btn" onClick={handleSend}>
                    Yuborish
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="success-box">{successText}</div>
                <button className="main-btn" onClick={closeBuyModal}>
                  Yopish
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}