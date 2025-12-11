import { snippets } from "../database/index.js";
import type { Request, Response } from "express";
import { randomBytes } from "crypto";
import axios from "axios";

export const createSnippet = async (req: Request, res: Response) => {
  const id = randomBytes(4).toString("hex");

  const { title, code } = req.body;
  snippets[id] = {
    id,
    title,
    code,
  };
  const url = process.env.MB_URL || `http://localhost:8005/events`;
  await axios.post(url, {
    type: "SnippetCreated",
    data: { id, title, code },
  });
  return res.status(201).json({
    success: true,
    snippet: snippets[id],
    message: "Created successfully",
  });
};

export const getSnippet = (_: Request, res: Response) => {
  return res
    .status(201)
    .json({ success: true, snippet: snippets, message: "Got successfully" });
};
