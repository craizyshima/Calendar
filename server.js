import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ←ここにあなたのDiscord Webhook URLを貼る
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1471899171215900692/4XmzaN2c69nYLWO7Wyn_IDfcQaUu8mDqwgZkbbzsND6Db0mmDLw3kTI1kZCBEdzXXoSw";

app.post("/discord", async (req, res) => {
  const { title, start, user, isCountdown } = req.body;
  try {
    const date = new Date(start).toLocaleString("ja-JP");

    await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        embeds: [{
          title: "📅 新しい予定が追加されました",
          color: user === "A" ? 3447003 : 16711935,
          fields: [
            { name: "タイトル", value: title },
            { name: "日時", value: date },
            { name: "作成者", value: user === "A" ? "Aさん" : "Bさん" },
            { name: "カウントダウン", value: isCountdown ? "はい 🎉" : "いいえ" }
          ]
        }]
      })
    });

    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
