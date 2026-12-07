import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";

export default function App(){
  return (
    <div>
      <Header />

      <StudentCard name="Nagy Anna"
      className="11.A"
      language="JavaScript"
      projectFinished={false}
      github="nagyA"/>
      
      <StudentCard name="Kiss Péter"
      className="12.E"
      language="Python"
      projectFinished={true}/>

      <StudentCard name="Tóth Ferenc"
      className="13.C"
      language="HTML"
      projectFinished={true}
      github="tothF"/>

      <Footer />
    </div>
  )
}