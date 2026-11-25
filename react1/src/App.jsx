import Header from "./components/Header"
import StudentList from "./components/StudentList"
import Footer from "./components/Footer"
import { Copy } from "./components/Footer"


export default function App(){
  return (
    <main>
      <Header />
      <StudentList />
      <Footer />
      <Copy />
    </main>
  )
}



/* export default function JS(){
  return (
      <>
        <h1>Üdv react!</h1>
        <p>Ez JavaScriptből került az oldalra</p>
      </>
  )
} */

/* export default function Bemutatkozas(){
  return (
    <div>
        <h1>Melcher Levente</h1>
        <h2>13.D</h2>
        <p>JSSSSS</p>
        <p><b>Hobbi</b></p>
    </div>
  )
} */