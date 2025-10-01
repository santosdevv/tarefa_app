import { tarefaModel } from "./tarefaModel.js";

export const cadastrarTarefa = async (req, res, next) => {
  const {titulo, descricao, data_prazo} = req.body

  try {
    if (!titulo) {
      const err = new Error("O campo titulo é obrigatorio")
      err.statusCode = 400
      throw err
    }
    if (!descricao) {
      const err = new Error("O campo descricao é obrigatorio")
      err.statusCode = 400
      throw err
    }
    if (!data_prazo) {
      const err = new Error("O campo data_prazo é obrigatorio")
      err.statusCode = 400
      throw err
    }

  } catch (error) {
    next(error)
  }
}
