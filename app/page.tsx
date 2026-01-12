import data from "./data.json";

export default function Home() {
  return (
    <main>
      <div className="container">
        {data.map((item, index) => {
          return (
            <div key={index}>
              <div className="imgContainer">
                <img src={item.url} alt={item.title} />
              </div>
              <span>{item.title}</span>
            </div>
          );
        })}
      </div>
    </main>
  );
}
