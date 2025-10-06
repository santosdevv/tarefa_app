import { useState } from "react"
import "./styles.css"

export const TarefaForm = () => {
    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [dataPrazo, setDataPrazo] = useState("")

    const HandleSubmit = async (e) => {
        e.preventDefault()

        const tarefa = {
            titulo,
            descricao,
            data_prazo: dataPrazo
        }

        try {
            const res = await fetch("http://localhost:3333/api/tarefas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(tarefa)
            })
            const data = await res.json()
            console.log(data);
            if (res.ok) {
                alert("Tarefa Cadastrada!")

                setTitulo("")
                setDescricao("")
                setDataPrazo("")
            }else{
                alert("Erro,", data.message)
            }
            
        } catch (error) {
            console.log("Erro ao enviar dados", error);

        }
    }

    return(
        <form className="form-tarefa" onSubmit={HandleSubmit}>
            <h3>Cadastro de Tarefa</h3>
            <label htmlFor="titulo">Titulo da tarefa</label>
            <input type="text" name="titulo" id="titulo" placeholder="Ex: Estudar JavaScript" onChange={(e)=> setTitulo(e.target.value)}/>

            <label htmlFor="descricao">Descreva a tarefa</label>
            <textarea type="text" name="descricao" id="descricao" placeholder="O que é preciso para realizar a tarefa" onChange={(e)=> setDescricao(e.target.value)}></textarea>

            <label htmlFor="data_prazo">Titulo da atividade</label>
            <input type="date" name="data_prazo" id="data_prazo" onChange={(e)=> setDataPrazo(e.target.value)}/>

            <input type="submit" value="Cadastrar" />
        </form>
    )
}
