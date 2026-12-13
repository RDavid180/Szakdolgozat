const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

const { authMiddleware, adminMiddleware } = require("./authMiddleware");


app.post("/api/register", async (req, res) => {
  try {
    const { veznev, kernev, felhnev, email, password, telszam } = req.body;

    const [users] = await db.query("SELECT id FROM felhasznalok WHERE email = ?", [email]);
    
    if (users.length > 0) return res.status(400).json({ message: "Ez az email cím már foglalt!" });

    const hashedPassword = await bcrypt.hash(password, 10)
    await db.query("INSERT INTO felhasznalok (vezeteknev, keresztnev, felhasznalonev, email, jelszo, telefonszam) VALUES (?,?,?,?,?,?)",
        [veznev, kernev, felhnev, email, hashedPassword, telszam]);

    res.json({ message: "Sikeres regisztráció!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Szerverhiba történt!" });
  }
});


app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query("SELECT * FROM felhasznalok WHERE email = ?", [email]);

    if (users.length === 0) return res.status(400).json({ message: "Hibás email cím vagy jelszó!" });

    const user = users[0];

    const correctPassword = await bcrypt.compare(password, user.password);
    if (!correctPassword) return res.status(400).json({ message: "Hibás email cím vagy jelszó!" });

    const token = jwt.sign(
      { id: user.id, role: user.szerepkor },
      process.env.JWT_SECRET,
      { expiresIn: "3h" },
    );

    res.json({
      message: "Sikeres bejelentkezés!",
      token: token,
      user: {
        id: user.id,
        name: user.felhasznalonev,
        role: user.szerepkor,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Szerverhiba történt!" });
  }
});


app.get("/api/products", async (req, res) => {
  try {
    const [termekek] = await db.query("SELECT * FROM termekek");
    res.json(termekek);
  } catch (error) {
    res.status(500).json({ message: "Szerverhiba történt!" });
  }
});


app.post("/api/insertProducts", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const { termeknev, leiras, ar, keszleten, kategoria } = req.body;

      if (!termeknev?.trim() || !Number.isInteger(Number(ar)) ||Number(ar) <= 0) {
        return res.status(400).json({ message: "Hibás adatok!" });
      }

      const [termekek] = await db.query("SELECT id FROM termekek WHERE termek_neve = ?", [termeknev]);
      if (termekek.length > 0) return res.status(400).json({ message: "Már van ilyen termék feltöltve!" });
      await db.query("INSERT INTO termekek (termek_neve, leiras, ar, keszleten, kategoria_id) VALUES (?,?,?,?,?)",
        [termeknev, leiras, ar, keszleten,  kategoria]);

      res.json({ message: "Sikeres termék feltöltés!" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Szerverhiba történt!" });
    }
  },
);


app.put("/api/products/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const { termeknev, leiras, ar, keszleten, kategoria } = req.body;

      if (!termeknev?.trim() || !Number.isInteger(Number(ar)) ||Number(ar) <= 0) {
        return res.status(400).json({ message: "Hibás adatok!" });
      }

      const [result] = await db.query("UPDATE termekek SET termek_neve=?, leiras=?, ar=?, keszleten=?, kategoria_id=? WHERE id = ?", [termeknev, leiras, ar, keszleten, kategoria, req.params.id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: "Nincs ilyen termék!" });

      res.json({ message: "Termék módosítva!" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Szerverhiba történt!" });
    }
  },
);


app.delete("/api/products/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const [result] = await db.query("DELETE FROM termekek WHERE id = ?", [req.params.id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: "Nincs ilyen termék!" });

      res.json({ message: "Termék törölve!" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Szerverhiba történt!" });
    }
  },
);

app.listen(PORT, () => {
  console.log(`A szerver sikeresen fut a következő porton: ${PORT}`);
});