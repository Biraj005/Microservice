import express from "express";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
interface DataTye {
  id: String;
  title: String;
  comments?: { id: String; content: String }[];
}

const snippteData: Record<string, DataTye> = {};

app.get("/snippets", (_, res) => {
  return res.status(200).json({
    success: true,
    snippets: Object.values(snippteData),
  });
});
app.post("/events", (req, res) => {
  const { type, data } = req.body;
  console.log("Event Received:", type);

  if (type === "SnippetCreated") {
    const { id, title } = data;
    snippteData[id] = { id, title, comments: [] };
  } else if (type === "CommentCreated") {
    const { id, content, snippetId } = data;
    snippteData[snippetId]!.comments!.push({ id, content });
  }

  return res.status(200).json({ });
});
const PORT = 8002;

app.listen(PORT, () => {
  console.log(`the query is running at ${PORT}`);
});
