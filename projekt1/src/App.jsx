// const poem = {
//   lines: [
//     'I write, erase, rewrite',
//     'Erase again, and then',
//     'A poppy blooms.'
//   ]
// };

// export default function Poem() {
//   return (
//     <article>
//       <h1>d</h1>
//       {poem.lines.map((line, index) =>{
//         if(index === 0 || index === -1){
//           <p key={index}>
//             {line}
//           </p>
//         }
//         else{
//           <>
//             <p key={index}>
//               {line}
//             </p>
//             <hr />
//           </>
//         }
//       }

       
//       )}
//     </article>
//   );
// }



// import { recipes } from './components/data';
// function Recipe({id, name, ingredients}){
//   return (
//     <>
//       <h2>{name}</h2>
//       <ul>
//         {ingredients.map(ingredient =>
//           <li key={ingredient}>
//                 {ingredient}
//           </li>
//         )}
//       </ul>
//     </>
//   )
// }


// export default function RecipeList() {
//   return (
//     <div>
//       <h1>Recipes</h1>
//       {recipes.map(recipe =>
//         <Recipe key={recipe.id} 
//                 name={recipe.name}
//                 ingredients={recipe.ingredients}/>
//       )}
//     </div>
//   );
// }


import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";

export default function App(){
  return (
    <>
      <Header />

      <div className="d-flex">
        <StudentCard name="Nagy Anna"
        grade="11.A"
        language="JavaScript"
        projectFinished={false}
        github="nagyA"/>
        
        <StudentCard name="Kiss Péter"
        grade="12.E"
        language="Python"
        projectFinished={true}/>

        <StudentCard name="Tóth Ferenc"
        grade="13.C"
        language="HTML"
        projectFinished={true}
        github="tothF"/>
      </div>

      <Footer />
    </>

  )
}