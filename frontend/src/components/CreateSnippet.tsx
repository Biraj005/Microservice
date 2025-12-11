import axios from "axios";
import { useEffect, useState } from "react";
import CreateComment from "./CreateComment";

export interface Comment{
  id:string
  content:string
}
export interface snippetSchema {
  id: string;
  title: string;
  comments:Comment[]
}

function CreateSnippet() {
  const [title, setTitle] = useState<string>();
  const [code, setCode] = useState<string>();
  const [snippets, setSnippets] = useState<Record<string, snippetSchema>>({});

  const createSnippet = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/api/v1/snippet",
        {
          title,
          code,
        }
      );
      console.log(response);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      } else {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    const getSnippets = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8002/snippets"
        )

        setSnippets(response.data.snippets);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        } else {
          console.log(error);
        }
      }
    };
    getSnippets();
  }, []);
  return (
    <div>
      <form
        className="flex flex-col space-y-4 mt-10 mx-10"
        onSubmit={createSnippet}
      >
        <input
          className="border rounded px-2 py-1 w-fit"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="border rounded px-2 py-1"
          placeholder="Write code snippets"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className="w-fit bg-black text-white px-4 py-2 rounded cursor-pointer">
          Add
        </button>
      </form>
       <ul className="mx-10 mt-5 border rounded p-2">
        {Object.values(snippets).map((snippet: snippetSchema) => {
        return (
          <li key={snippet.id}>
            <h3 className="font-bold">{snippet.title}</h3>
            <CreateComment key={snippet.id} snippet={snippet}/>
            <hr />
          </li>
        );
      })}
       </ul>
    </div>
  );
}

export default CreateSnippet;
