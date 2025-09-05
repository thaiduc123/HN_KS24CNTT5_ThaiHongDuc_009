import React, { useState, useReducer, useRef, useEffect } from "react";

type Word = {
  id: string;
  text: string;
  meaning: string;
  completed: boolean;
};

type Action =
  | { type: "ADD"; payload: Word }
  | { type: "REMOVE"; payload: string }
  | { type: "UPDATE"; payload: { id: string; text: string; meaning: string } }
  | { type: "INIT"; payload: Word[] };

function wordReducer(state: Word[], action: Action): Word[] {
  switch (action.type) {
    case "INIT":
      return action.payload;
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((t) => t.id !== action.payload);
    case "UPDATE":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, text: action.payload.text } : t
      );
    default:
      return state;
  }
}

const Storage = "myWords";
const VocabApp = () => {
  const [words, dispatch] = useReducer(wordReducer, []);
  const [text, setText] = useState("");
  const [meaning, setMean] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const saved = localStorage.getItem(Storage);
    if (saved) {
      dispatch({ type: "INIT", payload: JSON.parse(saved) });
    }
  }, []);
  useEffect(() => {
    if (words.length > 0) {
      localStorage.setItem(Storage, JSON.stringify(words));
    } else {
      localStorage.removeItem(Storage);
    }
  }, [words]);
  const handleAdd = () => {
    if (!text.trim()) return;
    const newWord: Word = {
      id: Date.now().toString(),
      text,
      meaning,
      completed: false,
    };
    dispatch({ type: "ADD", payload: newWord });
    setText("");
    inputRef.current?.focus();
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "10px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "green",
          color: "white",
          width: "800px",
          textAlign: "center",
          borderTopLeftRadius: "5px",
          borderTopRightRadius: "5px",
        }}
      >
        <h1>Quản lý từ vựng</h1>
      </div>
      <div
        style={{
          color: "green",
          width: "800px",
          backgroundColor: "#F5F5F5",
          height: "150px",
          borderBottomLeftRadius: "5px",
          borderBottomRightRadius: "5px",
        }}
      >
        <h2 style={{ marginLeft: "30px" }}>Thêm từ mới</h2>
        <form style={{ marginLeft: "30px" }}>
          <input
            type="text"
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Từ tiếng Anh"
            style={{
              width: "300px",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
            }}
          />
          <input
            type="text"
            ref={inputRef}
            value={meaning}
            onChange={(e) => setMean(e.target.value)}
            placeholder="Nghĩa tiếng Việt"
            style={{
              marginLeft: "10px",
              width: "300px",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              marginLeft: "20px",
              width: "80px",
              padding: "10px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Thêm
          </button>
        </form>
      </div>
      <div
        style={{
          marginTop: "20px",
          width: "800px",
          backgroundColor: "#F5F5F5",
          borderRadius: "5px",
        }}
      >
        <h2
          style={{ color: "green", marginLeft: "30px", marginBottom: "30px" }}
        >
          Danh sách từ vựng
        </h2>
        <ul style={{ listStyle: "none" }}>
          {words.map((i) => (
            <VocabInfo key={i.id} words={i} dispatch={dispatch} />
          ))}
        </ul>
      </div>
    </div>
  );
};

type VocabProps = { words: Word; dispatch: React.Dispatch<Action> };
const VocabInfo: React.FC<VocabProps> = ({ words, dispatch }) => {
  const [editing, setEditing] = useState(false);
  const [textValue, setTextValue] = useState(words.text);
  const [meanValue, setMeanValue] = useState(words.meaning);
  const edit = useRef<HTMLInputElement>(null);

  const handleUpdate = () => {
    dispatch({
      type: "UPDATE",
      payload: {
        id: words.id,
        text: textValue.trim(),
        meaning: meanValue.trim(),
      },
    });
    setEditing(false);
  };

  return (
    <li style={{marginTop:"20px"}}>
      {editing ? (
        <div>
          <input
            ref={edit}
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            style={{
              width: "200px",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
            }}
          />
          <input
            ref={edit}
            value={meanValue}
            onChange={(e) => setMeanValue(e.target.value)}
            style={{
              marginLeft: "10px",
              width: "200px",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
            }}
          />
          <button
            onClick={handleUpdate}
            style={{
              color: "white",
              backgroundColor: "blue",
              border: "none",
              borderRadius: "5px",
              width: "60px",
              padding: "10px",
              marginLeft: "30px",
            }}
          >
            Lưu
          </button>
          <button
            onClick={() => setEditing(false)}
            style={{
              color: "white",
              backgroundColor: "red",
              border: "none",
              borderRadius: "5px",
              width: "60px",
              padding: "10px",
              marginLeft: "10px",
            }}
          >
            Hủy
          </button>
        </div>
      ) : (
        <div>
          <span>{words.completed ? <s>{words.text}</s> : words.text}</span>
          <span>
            {" : "}
            {words.completed ? <s>{words.meaning}</s> : words.meaning}
          </span>
          <button
            onClick={() => setEditing(true)}
            style={{
              color: "white",
              backgroundColor: "blue",
              border: "none",
              borderRadius: "5px",
              width: "60px",
              padding: "10px",
              marginLeft: "30px",
            }}
          >
            Sửa
          </button>
          <button
            onClick={() => dispatch({ type: "REMOVE", payload: words.id })}
            style={{
              color: "white",
              backgroundColor: "red",
              border: "none",
              borderRadius: "5px",
              width: "60px",
              padding: "10px",
              marginLeft: "10px",
            }}
          >
            Xóa
          </button>
        </div>
      )}
    </li>
  );
};
export default VocabApp;
