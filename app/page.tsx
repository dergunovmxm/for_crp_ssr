import data from "./data.json";

export default function Home() {
  const styles = {
    container: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
      padding: "72px",
    },
    card: {
      display: "flex",
      flexDirection: "column",
      width: "300px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    imgContainer: {
      width: "100%",
      height: "300px",
      overflow: "hidden",
    },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  };
  return (
    <main>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          padding: "72px",
        }}
      >
        {data.map((item, index) => {
          return (
            <div key={index}>
              <div style={styles.imgContainer}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <span>{item.title}</span>
            </div>
          );
        })}
      </div>
    </main>
  );
}
