export default function Home() {
  const studentName = process.env.NEXT_PUBLIC_STUDENT_NAME ?? "ShawaizSher";
  const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Lab8_App";

  const labs = [
    "Lab 1 — Introduction to Cloud",
    "Lab 2 — Docker Basics",
    "Lab 3 — Docker Compose",
    "Lab 4 — LocalStack (AWS Local)",
    "Lab 5 — S3 & IAM",
    "Lab 6 — EC2 with LocalStack",
    "Lab 7 — Terraform (IaC)",
    "Lab 8 — Vercel Deployment",
  ];

  return (
    <main
      style={{
        textAlign: "center",
        marginTop: "8%",
        fontFamily: "system-ui, sans-serif",
        padding: "0 1rem",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
        Lab 8 — Vercel Deployment
      </h1>
      <p style={{ color: "#666", marginBottom: "2rem" }}>App: {appName}</p>

      <section style={{ fontSize: "1.2rem", lineHeight: 1.8 }}>
        <p>
          <strong>Name:</strong> {studentName}
        </p>
        <p>
          <strong>Enrollment:</strong> 01-131232-082
        </p>
        <p>
          <strong>Course:</strong> Cloud Computing
        </p>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem" }}>Completed Labs</h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "inline-block",
            textAlign: "left",
            marginTop: "1rem",
          }}
        >
          {labs.map((lab) => (
            <li key={lab} style={{ padding: "4px 0" }}>
              ✓ {lab}
            </li>
          ))}
        </ul>
      </section>

      <footer style={{ marginTop: "3rem", color: "#888", fontSize: "0.9rem" }}>
        Deployed on Vercel · Next.js · Edge + Serverless
      </footer>
    </main>
  );
}
