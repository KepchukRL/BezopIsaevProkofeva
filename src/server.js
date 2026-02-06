import express from 'express';
import cors from 'cors';
import { Sequelize, DataTypes } from 'sequelize';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json()); 


const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite',
  logging: false,
});


const User = sequelize.define('User', {
  login: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('guest', 'owner', 'admin'),
    defaultValue: 'guest',
  },
});


sequelize.sync().then(async () => {
  const adminExists = await User.findOne({ where: { login: 'okseiadmin' } });
  if (!adminExists) {
    await User.create({
      login: 'okseiadmin',
      password: 'asd99vyt',
      role: 'admin',
    });
  }

  const ownerExists = await User.findOne({ where: { login: '786712' } });
  if (!ownerExists) {
    await User.create({
      login: '786712',
      password: 'qwe42cvv',
      role: 'owner',
    });
  }
  
  console.log('Database synced and users created');
});


app.post('/api/login', async (req, res) => {
  const { login, password } = req.body;

  try {
    if (login === 'okseiadmin' && password === 'asd99vyt') {
      return res.json({ 
        success: true, 
        role: 'admin',
        message: 'Вход выполнен как администратор'
      });
    }
    
    if (login === '786712' && password === 'qwe42cvv') {
      return res.json({ 
        success: true, 
        role: 'owner',
        message: 'Вход выполнен как владелец'
      });
    }
    
  
    return res.json({ 
      success: true, 
      role: 'guest',
      message: 'Вход выполнен как гость'
    });
    
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера' 
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});