const supabase = require('../config/supabase');

// REGISTER
const createUser = async (req, res) => {
  const { data, error } = await supabase
    .from('users')
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.status(201).json(data[0]);
};

// LOGIN (simples)
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .eq('password', password)
    .single();

  if (error) return res.status(401).json({ error: 'Credenciais inválidas' });

  res.json(data);
};

module.exports = {
  createUser,
  loginUser
};