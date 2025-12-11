import { useEffect, useState } from "react";
import axios from "axios";
import type { snippetSchema } from "./CreateSnippet";


interface CommentType {
  commentId: string;
  text: string;
}

export default function CreateComment({snippet}:{snippet:snippetSchema}) {
  const [text, setText] = useState<string>("");
  const [comments, setComments] = useState<CommentType[]>([]);

  const addComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `http://localhost:8001/api/v1/snippet/${snippet.id}/comment`,
        { text }
      );

      // Push newly created comment
      setComments((prev) => [...prev, response.data.comment]);
      setText(""); // Clear input after adding
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   const fetchComments = async () => {
  //     try {
  //       const response = await axios.get(
  //         `http://localhost:8001/api/v1/snippet/${snippetId}/comment`
  //       );
  //       setComments(response.data.comments); 
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   fetchComments();
  // }, [snippet.id]);

  return (
    <div>
      <ul>
        {snippet.comments.map((comment) => (
          <li key={comment.id}>{comment.content}</li>
        ))}
      </ul>

      <form className="my-3" onSubmit={addComment}>
        <input
          className="border rounded mr-5 px-2"
          type="text"
          placeholder="Add comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="bg-black text-white px-4 border rounded">
          Add comment
        </button>
      </form>
    </div>
  );
}
