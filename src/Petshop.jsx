import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";
import { IconButton, InputAdornment } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
function Petshop() {
// Estado que armazena os dados vindos do backend
const [animais, setPetshop] = useState([]);
// Estado para armazenar o texto digitado na busca
const [busca, setBusca] = useState("");
// useEffect executa quando o componente carrega
// Faz a requisição para o Spring Boot
useEffect(() => {
fetch("http://localhost:8080/api/petshop")
.then((res) => res.json())
.then((data) => setPetshop(data));
}, []);
// Filtro de busca pelo nome do pet
const animaisFiltrados = animais.filter((animais) =>
animais.nome.toLowerCase().includes(busca.toLowerCase())
);

// Definição das colunas da DataGrid
const columns = [
{ field: "id", headerName: "Id", flex: 1 },
{ field: "nome", headerName: "Nome", flex: 2 },
{ field: "raca", headerName: "Raca", flex: 2 },
{ field: "sexo", headerName: "Sexo", flex: 2 },
];
return (
<Container>
{/* Título da página */}
<Typography variant="h4" sx={{ mt: 4 }}>
Lista de animais
</Typography>
{/* Campo de busca */}
{/* Campo de busca */}
<TextField
  label="Buscar por nome"
  variant="outlined"
  fullWidth
  sx={{ my: 2 }}
  value={busca} // 👈 PASSO 2 (campo controlado)
  onChange={(e) => setBusca(e.target.value)}
  InputProps={{
    endAdornment: busca && (
      <InputAdornment position="end">
        <IconButton onClick={() => setBusca("")} edge="end">
          <ClearIcon />
        </IconButton>
      </InputAdornment>
    ),
  }} // 👈 PASSO 3 (botão de limpar)
/>
{/* Paper cria efeito de cartão na tabela */}
<Paper sx={{ height: 400 }}>
<DataGrid
rows={animaisFiltrados} // Dados exibidos
columns={columns} // Colunas configuradas
pageSize={5} // Quantidade de linhas por página
rowsPerPageOptions={[5, 10]} // Opções de paginação
getRowId={(row) => row.id} // Define o ID único de cada linha
/>
</Paper>
</Container>
);
}
export default Petshop;