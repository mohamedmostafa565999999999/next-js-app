import { Children } from "react";
export const metadata = {
  title: "articles page",
};

export default function({children}) {
  return(
    <div>
      <h1>Articles</h1>
      <div 
        style={{
          marginTop:"50px",
          background: "green",
          border: "20px",
          borderRadius: "10px",
        }}>
          {children}
      </div>
    </div>
  )
}