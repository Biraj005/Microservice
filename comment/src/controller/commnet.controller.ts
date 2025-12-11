import { commentsDb } from "../database/index.js";
import type { Request, Response } from "express";
import { randomBytes } from "crypto";
import axios from "axios";

export const createComment =async (req: Request, res: Response) => {
  const commentid = randomBytes(4).toString("hex");

  const { text } = req.body;

  const snippetId = req.params.id!;

  const comments = commentsDb[snippetId] || [];

  comments.push({ commentid, text });

  commentsDb[snippetId] = comments;

  const url =  process.env.MB_URL || `http://localhost:8005/events`;

  await axios.post(url, {
    type: "CommentCreated",
    data: { id: commentid, content: text, snippetId },
  });

  return res.status(201).json({
    success: true,
    message: "Comment Added",
    comment: { commentid, text },
  });
};

export const getComment = (req: Request, res: Response) => {
  const snippetId = req.params.id!;

  return res.status(200).json({
    success: true,
    comments: commentsDb[snippetId] || [],
  });
};
