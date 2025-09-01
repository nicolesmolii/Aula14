function App() {
  return (
    <div>
      <h1>Aula 14 - Trabalhando com Props</h1>
      <Saudacao nome="Ana" />
      <Saudacao nome="Carlos" />
      <Saudacao nome="Beatriz" />
      <h2>Exemplo de Cards:</h2>
      <Card titulo="React" descricao="Biblioteca para interfaces." />
      <Card titulo="Vue" descricao="Framework progressivo para UI." />
      <Card titulo="Angular" descricao="Framework completo da Google." />
    </div>
  );
}