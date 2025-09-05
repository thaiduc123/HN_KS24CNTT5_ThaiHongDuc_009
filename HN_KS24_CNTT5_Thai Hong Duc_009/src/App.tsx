import VocabApp from "./component/Vocabulary"
import { Pagination } from "antd";
function App() {

  return (
    <>
      <VocabApp></VocabApp>
      <Pagination align="center" defaultCurrent={1} />
    <br />
    </>
  )
}

export default App
