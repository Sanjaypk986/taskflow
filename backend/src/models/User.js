import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(191),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  },
);

export async function findUserByEmail(email) {
  return User.findOne({ where: { email } });
}

export async function findUserById(id) {
  return User.findByPk(id, {
    attributes: ['id', 'name', 'email', 'created_at'],
  });
}

export async function createUser({ name, email, password }) {
  return User.create({ name, email, password });
}

export default User;
