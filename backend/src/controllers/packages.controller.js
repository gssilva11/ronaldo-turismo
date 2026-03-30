const supabase = require('../config/supabase')

// GET ALL
const getAllPackages = async (req, res) => {
  const { data, error } = await supabase.from('packages').select('*')

  if (error) return res.status(500).json({ error: error.message })

  res.json(data)
}

// GET BY ID
const getPackageById = async (req, res) => {
  const { id } = req.params

  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return res.status(500).json({ error: error.message })

  res.json(data)
}

// CREATE
const createPackage = async (req, res) => {
  const { data, error } = await supabase
    .from('packages')
    .insert([req.body])
    .select()

  if (error) return res.status(500).json({ error: error.message })

  res.status(201).json(data[0])
}

// UPDATE
const updatePackage = async (req, res) => {
  const { id } = req.params

  const { data, error } = await supabase
    .from('packages')
    .update(req.body)
    .eq('id', id)
    .select()

  if (error) return res.status(500).json({ error: error.message })

  res.json(data[0])
}

// DELETE
const deletePackage = async (req, res) => {
  const { id } = req.params

  const { error } = await supabase
    .from('packages')
    .delete()
    .eq('id', id)

  if (error) return res.status(500).json({ error: error.message })

  res.json({ message: 'Pacote deletado com sucesso!' })
}

module.exports = {
  getAllPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
};