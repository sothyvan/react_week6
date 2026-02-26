import Header from "./components/Header";
import Scores  from "./components/Scores";
import { HTML_RESULTS } from "./data";
import { JAVA_RESULTS } from "./data";
import { PYTHON_RESULTS } from "./data";
import { ENGLISH_RESULTS } from "./data";

function App() {
  return (
    <>
      <Header batchName = "Generation 11"/>

      <main className="scores-container">
        <div className="scores">
            <Scores courseName = "JAVA" courseResults = {JAVA_RESULTS}/>
        </div>
        <div className="scores">
            <Scores courseName = "HTML" courseResults = {HTML_RESULTS}/>
        </div>
        <div className="scores">
            <Scores courseName = "PYTHON" courseResults = {PYTHON_RESULTS}/>
        </div>
        <div className="scores">
            <Scores courseName = "ENGLISH" courseResults = {ENGLISH_RESULTS}/>
        </div>
      </main>
    </>
  );
}

export default App;
