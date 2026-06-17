// O site real é o arquivo estático em public/index.html, servido em "/"
// através do rewrite no next.config.mjs. Este fallback só renderiza se
// esse rewrite for ignorado.
export default function Page() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <p>
        Abra o site em <a href="/index.html">/index.html</a> ou treine em{" "}
        <a href="/treino">/treino</a>.
      </p>
    </main>
  )
}
